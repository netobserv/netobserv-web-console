package loki

import (
	"net/url"
	"strconv"
	"strings"
	"testing"
	"time"

	"github.com/stretchr/testify/require"
)

func proxyParams(now time.Time) url.Values {
	return url.Values{"srcAddr": {"10.0.0.1"}, "srcPort": {"45678"}, "dstAddr": {"10.0.0.2"}, "dstPort": {"8080"}, "startMs": {fmtInt(now.Add(-time.Minute).UnixMilli())}, "endMs": {fmtInt(now.Add(-30 * time.Second).UnixMilli())}}
}
func fmtInt(v int64) string { return strconv.FormatInt(v, 10) }

func TestProxyQueryScopesAndBounds(t *testing.T) {
	now := time.Date(2026, 10, 28, 12, 0, 0, 0, time.UTC)
	p := proxyParams(now)
	p.Set("cluster", `cluster" | drop SrcAddr`)
	q, err := BuildProxyQuery("http://loki:3100/", p, now, true)
	require.NoError(t, err)
	parsed, err := url.Parse(q.URL)
	require.NoError(t, err)
	logql := parsed.Query().Get("query")
	require.Contains(t, logql, `{app="netobserv-proxy",_RecordType="proxyRequest"}`)
	require.Contains(t, logql, `(SrcAddr="10.0.0.1" and SrcPort=45678 and DstAddr="10.0.0.2" and DstPort=8080)`)
	require.Contains(t, logql, `(SrcAddr="10.0.0.2" and SrcPort=8080 and DstAddr="10.0.0.1" and DstPort=45678)`)
	require.Contains(t, logql, `K8S_ClusterName="cluster\" | drop SrcAddr"`)
	require.True(t, q.Pending)
	require.Equal(t, now.UnixMilli(), q.SearchEndMs)
	old, err := BuildProxyQuery("http://loki", p, now.Add(time.Hour), true)
	require.NoError(t, err)
	require.False(t, old.Pending)
	require.Equal(t, now.Add(-30*time.Second+ProxyLookahead).UnixMilli(), old.SearchEndMs)
}

func TestProxyQueryExactOverlapAndReceptionPrecision(t *testing.T) {
	now := time.Date(2026, 12, 9, 12, 0, 0, 0, time.UTC)
	p := proxyParams(now)
	start := now.Add(-time.Minute).UnixMilli() + 789
	end := now.Add(-30*time.Second).UnixMilli() + 123
	p.Set("startMs", fmtInt(start))
	p.Set("endMs", fmtInt(end))
	q, err := BuildProxyQuery("http://loki", p, now, false)
	require.NoError(t, err)
	parsed, err := url.Parse(q.URL)
	require.NoError(t, err)
	// Requests ending before start or starting after end must not match, even
	// when they are less than the former two-second tolerance away.
	require.Contains(t, parsed.Query().Get("query"), " | ProxyStartMs<="+fmtInt(end)+" and ProxyEndMs>="+fmtInt(start)+" |")
	// A record received at start can have a timestamp truncated to this second.
	require.Equal(t, start-789, q.SearchStartMs)
	require.Equal(t, fmtInt((start-789)*int64(time.Millisecond)), parsed.Query().Get("start"))
	require.Equal(t, now.UnixMilli(), q.SearchEndMs)
	require.True(t, q.Pending)

	closed, err := BuildProxyQuery("http://loki", p, time.UnixMilli(end).Add(ProxyLookahead), false)
	require.NoError(t, err)
	require.False(t, closed.Pending)
	require.Equal(t, end+ProxyLookahead.Milliseconds(), closed.SearchEndMs)
}

func TestProxyQueryValidation(t *testing.T) {
	now := time.Now()
	for _, tc := range []struct {
		key, value string
		cluster    bool
	}{
		{"srcAddr", `1.2.3.4" or true`, false}, {"dstAddr", "::%eth0", false}, {"srcPort", "0", false}, {"dstPort", "65536", false},
		{"startMs", "garbage", false}, {"endMs", "1", false}, {"cluster", "", true}, {"udn", "tenant-a", false},
		{"startMs", "0", false}, {"startMs", "-1", false}, {"endMs", fmtInt(now.UnixMilli() + 1), false},
		{"startMs", fmtInt(now.Add(-25 * time.Hour).UnixMilli()), false},
	} {
		t.Run(tc.key+tc.value, func(t *testing.T) {
			p := proxyParams(now)
			p.Set(tc.key, tc.value)
			_, err := BuildProxyQuery("http://loki", p, now, tc.cluster)
			require.Error(t, err)
		})
	}
	p := proxyParams(now)
	p.Set("srcAddr", "::ffff:192.0.2.1")
	p.Set("dstAddr", "2001:db8::2")
	q, err := BuildProxyQuery("http://loki", p, now, false)
	require.NoError(t, err)
	parsed, _ := url.Parse(q.URL)
	require.True(t, strings.Contains(parsed.Query().Get("query"), `SrcAddr="192.0.2.1"`))
}
