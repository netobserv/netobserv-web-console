import axios from 'axios';
import { ContextSingleton } from '../../utils/context';
import {
  getAlerts,
  getAlertsByRuleGroup,
  getExportFlowsURL,
  getFlowRecords,
  getRecordingRules,
  getUDNs,
  queryPrometheusMetric
} from '../routes';

jest.mock('axios', () => ({
  __esModule: true,
  default: { get: jest.fn(), defaults: {} }
}));
const mockedGet = axios.get as jest.Mock;

const okResponse = {
  status: 200,
  statusText: 'OK',
  data: {
    result: [],
    stats: { numQueries: 0, limitReached: false, dataSources: [] },
    unixTimestamp: 1700000000,
    portNaming: {}
  }
};

type Variant = {
  name: string;
  proxyBaseUrl?: string;
  expectedBase: string;
  expectedPromBase: string;
};

const variants: Variant[] = [
  {
    name: 'standalone',
    expectedBase: '',
    expectedPromBase: ''
  },
  {
    name: 'openshift-console-plugin',
    expectedBase: '/api/proxy/plugin/netobserv-plugin/backend',
    expectedPromBase: '' // managed by the console backend directly
  },
  {
    name: 'headlamp-plugin',
    proxyBaseUrl: '/clusters/mycluster/api/v1/namespaces/netobserv/services/http:netobserv-plugin:9001/proxy',
    expectedBase: '/clusters/mycluster/api/v1/namespaces/netobserv/services/http:netobserv-plugin:9001/proxy',
    expectedPromBase: '/clusters/mycluster/api/v1/namespaces/netobserv/services/http:netobserv-plugin:9001/proxy'
  },
  {
    name: 'mock',
    expectedBase: '',
    expectedPromBase: ''
  }
];

variants.forEach(variant => {
  describe(`when running as ${variant.name}`, () => {
    beforeEach(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ContextSingleton.init(variant.name as any, variant.proxyBaseUrl);
      mockedGet.mockReset();
      mockedGet.mockResolvedValue(okResponse);
    });

    it('getFlowRecords should build backend URL', () => {
      getFlowRecords({ filters: '', recordType: 'flowLog', dataSource: 'auto', packetLoss: 'all', limit: 100 });
      expect(mockedGet).toHaveBeenCalledTimes(1);
      expect(mockedGet.mock.calls[0][0]).toEqual(variant.expectedBase + '/api/loki/flow/records');
    });

    it('getAlerts should build backend URL', () => {
      getAlerts('alertname=Foo');
      expect(mockedGet).toHaveBeenCalledTimes(1);
      expect(mockedGet.mock.calls[0][0]).toEqual(
        variant.expectedPromBase + '/api/prometheus/api/v1/rules?type=alert&match%5B%5D=%7Balertname%3DFoo%7D'
      );
    });

    it('getAlertsByRuleGroup should build backend URL', () => {
      getAlertsByRuleGroup('netobserv.rules');
      expect(mockedGet).toHaveBeenCalledTimes(1);
      expect(mockedGet.mock.calls[0][0]).toEqual(
        variant.expectedPromBase + '/api/prometheus/api/v1/rules?type=alert&rule_group%5B%5D=netobserv.rules'
      );
    });

    it('getRecordingRules should build backend URL', () => {
      getRecordingRules('netobserv');
      expect(mockedGet).toHaveBeenCalledTimes(1);
      expect(mockedGet.mock.calls[0][0]).toEqual(
        variant.expectedPromBase + '/api/prometheus/api/v1/rules?type=record&match%5B%5D=%7Bnetobserv%7D'
      );
    });

    it('queryPrometheusMetric should build backend URL', () => {
      queryPrometheusMetric('rate(flows[5m])');
      expect(mockedGet).toHaveBeenCalledTimes(1);
      expect(mockedGet.mock.calls[0][0]).toEqual(
        variant.expectedPromBase + '/api/prometheus/api/v1/query?query=rate(flows%5B5m%5D)'
      );
    });

    it('getUDNs should build backend URL', () => {
      getUDNs('some-tenant');
      expect(mockedGet).toHaveBeenCalledTimes(1);
      expect(mockedGet.mock.calls[0][0]).toEqual(variant.expectedBase + '/api/resources/udns');
    });

    it('getExportFlowsURL should build backend URL', () => {
      expect(
        getExportFlowsURL(
          {
            recordType: 'flowLog',
            dataSource: 'auto',
            packetLoss: 'all',
            limit: 100,
            structuredFilters: { list: [], match: 'all' }
          },
          { columns: ['SrcAddr', 'DstAddr'] }
        )
      ).toEqual(
        variant.expectedBase +
          '/api/loki/export?recordType=flowLog&dataSource=auto&packetLoss=all&limit=100&filters=&format=csv&columns=SrcAddr%2CDstAddr'
      );
    });
  });
});
