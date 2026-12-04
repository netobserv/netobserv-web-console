package merger

import (
	"fmt"
	"slices"
	"sort"
	"strings"
	"sync"
	"time"

	"github.com/netobserv/network-observability-console-plugin/pkg/model"
	"github.com/netobserv/network-observability-console-plugin/pkg/utils/constants"
)

type StreamMerger struct {
	index        map[string]indexedStream
	merged       model.Streams
	stats        []interface{}
	numQueries   int
	reqLimit     int
	totalEntries int
	duplicates   int
	limitReached bool
	datasources  []constants.DataSource
	mu           sync.RWMutex
}

func NewStreamMerger(reqLimit int) *StreamMerger {
	return &StreamMerger{
		reqLimit: reqLimit,
		index:    map[string]indexedStream{},
		merged:   model.Streams{},
		stats:    []interface{}{},
	}
}

type indexedStream struct {
	stream  model.Stream
	entries map[string]interface{}
	index   int
}

type indexedEntry struct {
	streamIndex int
	entry       model.Entry
}

func uniqueStream(s *model.Stream) string {
	var labels []string
	for lbl := range s.Labels {
		labels = append(labels, lbl)
	}
	sort.Strings(labels)
	sb := strings.Builder{}
	for _, lbl := range labels {
		sb.WriteString(lbl)
		sb.WriteByte('=')
		sb.WriteString(s.Labels[lbl])
		sb.WriteByte(',')
	}
	return sb.String()
}

func uniqueEntry(e *model.Entry) string {
	return e.Timestamp.String() + e.Line
}

func (m *StreamMerger) Add(from *model.QueryResponse, ds constants.DataSource) (model.ResultValue, error) {
	streams, ok := from.Data.Result.(model.Streams)
	if !ok {
		return nil, fmt.Errorf("loki returned an unexpected type for StreamMerger: %T", from)
	}

	m.mu.Lock()
	defer m.mu.Unlock()

	m.numQueries++
	if !slices.Contains(m.datasources, ds) {
		m.datasources = append(m.datasources, ds)
	}
	m.stats = append(m.stats, from.Data.Stats)
	totalEntries := 0
	for _, stream := range streams {
		lkey := uniqueStream(&stream)
		idxStream, streamExists := m.index[lkey]
		if !streamExists {
			// Stream doesn't exist => create new index
			idxStream = indexedStream{
				stream:  stream,
				entries: map[string]interface{}{},
				index:   len(m.index),
			}
		}
		// Merge content (entries)
		for _, e := range stream.Entries {
			totalEntries++
			ekey := uniqueEntry(&e)
			if _, entryExists := idxStream.entries[ekey]; !entryExists {
				// Add entry to the existing stream, and mark it as existing in idxStream.entries
				idxStream.entries[ekey] = nil
				if streamExists {
					idxStream.stream.Entries = append(idxStream.stream.Entries, e)
				}
			} else {
				// Else: entry found => ignore duplicate
				m.duplicates++
			}
		}
		// Add or overwrite index
		m.index[lkey] = idxStream
		if !streamExists {
			// Stream doesn't exist => append it
			m.merged = append(m.merged, idxStream.stream)
		} else {
			m.merged[idxStream.index] = idxStream.stream
		}
	}
	if from.LimitReached || totalEntries >= m.reqLimit {
		m.limitReached = true
	}
	m.totalEntries += totalEntries
	return m.merged, nil
}

func (m *StreamMerger) Get() *model.AggregatedQueryResponse {
	m.mu.RLock()
	defer m.mu.RUnlock()
	streams := m.merged
	uniqueEntries := 0
	for _, stream := range streams {
		uniqueEntries += len(stream.Entries)
	}
	limitReached := m.limitReached
	if m.reqLimit > 0 && uniqueEntries > m.reqLimit {
		limitReached = true
		streams = limitStreams(streams, m.reqLimit)
	}
	return &model.AggregatedQueryResponse{
		ResultType: model.ResultTypeStream,
		Result:     streams,
		Stats: model.AggregatedStats{
			NumQueries:   m.numQueries,
			LimitReached: limitReached,
			TotalEntries: m.totalEntries,
			Duplicates:   m.duplicates,
			QueriesStats: m.stats,
			DataSources:  m.datasources,
		},
		UnixTimestamp: time.Now().Unix(),
	}
}

func limitStreams(streams model.Streams, limit int) model.Streams {
	if limit <= 0 {
		return streams
	}
	entries := []indexedEntry{}
	for streamIndex, stream := range streams {
		for _, entry := range stream.Entries {
			entries = append(entries, indexedEntry{streamIndex: streamIndex, entry: entry})
		}
	}
	if len(entries) <= limit {
		return streams
	}
	sort.SliceStable(entries, func(i, j int) bool {
		return entries[i].entry.Timestamp.After(entries[j].entry.Timestamp)
	})
	keptByStream := make(map[int][]model.Entry, len(streams))
	for _, indexed := range entries[:limit] {
		keptByStream[indexed.streamIndex] = append(keptByStream[indexed.streamIndex], indexed.entry)
	}
	limited := model.Streams{}
	for streamIndex, stream := range streams {
		kept := keptByStream[streamIndex]
		if len(kept) == 0 {
			continue
		}
		sort.SliceStable(kept, func(i, j int) bool {
			return kept[i].Timestamp.After(kept[j].Timestamp)
		})
		limited = append(limited, model.Stream{Labels: stream.Labels, Entries: kept})
	}
	return limited
}
