import { ContextSingleton } from '../context';

describe('ContextSingleton', () => {
  it('should get standalone host and URLs', () => {
    ContextSingleton.init('standalone');

    // Empty host root
    expect(ContextSingleton.getBaseUrl()).toEqual('');
    expect(ContextSingleton.getBaseUrl(true)).toEqual('');

    // URLs
    expect(ContextSingleton.getUrl('network-traffic')).toEqual('/console-netflow-traffic');
    expect(ContextSingleton.getUrl('network-health', '?somearg=1')).toEqual('/console-network-health?somearg=1');
    expect(ContextSingleton.getUrl('health-rule-edit-custom', '?somearg=1')).toBeUndefined();

    // URL func
    let b = false;
    const f = (url: string) => {
      expect(url).toEqual('/console-netflow-traffic');
      b = true;
    };
    ContextSingleton.ifUrl('network-traffic', f);
    expect(b).toBe(true);
    b = false;
    ContextSingleton.ifUrl('health-rule-edit-custom', f);
    expect(b).toBe(false);
  });

  it('should get openshift plugin host and URLs', () => {
    ContextSingleton.init('openshift-console-plugin');

    // Console plugin proxy
    expect(ContextSingleton.getBaseUrl()).toEqual('/api/proxy/plugin/netobserv-plugin/backend');
    expect(ContextSingleton.getBaseUrl(true)).toEqual('');

    // URLs
    expect(ContextSingleton.getUrl('network-traffic')).toEqual('/netflow-traffic');
    expect(ContextSingleton.getUrl('health-rule-edit-custom', '?somearg=1')).toEqual(
      '/network-health/rules/ns?somearg=1'
    );

    // URL func
    let b = false;
    const f = (url: string) => {
      expect(url).toEqual('/netflow-traffic');
      b = true;
    };
    ContextSingleton.ifUrl('network-traffic', f);
    expect(b).toBe(true);
  });

  it('should get mock host and URLs', () => {
    ContextSingleton.init('mock');

    // Empty host root
    expect(ContextSingleton.getBaseUrl()).toEqual('');
    expect(ContextSingleton.getBaseUrl(true)).toEqual('');

    // URLs
    expect(ContextSingleton.getUrl('network-traffic')).toEqual('/console-netflow-traffic');
    expect(ContextSingleton.getUrl('network-health', '?somearg=1')).toEqual('/console-network-health?somearg=1');
    expect(ContextSingleton.getUrl('health-rule-edit-custom', '?somearg=1')).toEqual(
      '/console-health-rule-wizard?somearg=1'
    );

    // URL func
    let b = false;
    const f = (url: string) => {
      expect(url).toEqual('/console-netflow-traffic');
      b = true;
    };
    ContextSingleton.ifUrl('network-traffic', f);
    expect(b).toBe(true);
  });

  it('should get headlamp host and URLs', () => {
    ContextSingleton.init('headlamp-plugin', 'somehost');

    // Empty host root
    expect(ContextSingleton.getBaseUrl()).toEqual('somehost');
    expect(ContextSingleton.getBaseUrl(true)).toEqual('somehost');

    // URLs
    expect(ContextSingleton.getUrl('network-traffic')).toEqual('/console-netflow-traffic');
    expect(ContextSingleton.getUrl('network-health', '?somearg=1')).toBeUndefined();
    expect(ContextSingleton.getUrl('health-rule-edit-custom', '?somearg=1')).toBeUndefined();

    // URL func
    let b = false;
    const f = (url: string) => {
      expect(url).toEqual('/console-netflow-traffic');
      b = true;
    };
    ContextSingleton.ifUrl('network-traffic', f);
    expect(b).toBe(true);
  });
});
