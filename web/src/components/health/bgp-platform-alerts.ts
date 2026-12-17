import { Rule } from '@openshift-console/dynamic-plugin-sdk';
import { AlertsResult } from '../../api/alert';
import { parseHealthContextAnnotation } from './health-context';
import { injectAlertRuleIds } from './ovn-health-fetcher';

/**
 * BGP / BFD session alert names from bgp-cloud-connector PrometheusRules.
 * Source: openshift/bgp-cloud-connector config/prometheus/rules-frrk8s.yaml
 *
 * These alerts are based on frrk8s_* metrics exposed by the frr-k8s daemonset.
 * They are shipped by bgp-cloud-connector because it drives the FRRConfiguration lifecycle.
 *
 * The rules carry the netobserv="true" label and a netobserv_io_network_health annotation
 * with an empty JSON object: they opt into the health dashboard but cannot be routed to a
 * context tab generically (no contextTab). Discovery is hard-coded here until the annotation
 * carries routing, mirroring the temporary OVN shim (see ovn-health-fetcher.ts).
 */
export const BGP_PLATFORM_ALERT_NAMES: readonly string[] = [
  'BGPSessionDown',
  'BGPPeerFlapping',
  'BGPNoPrefixesReceived',
  'BGPNoPrefixesAnnounced',
  'BFDSessionDown',
  'BFDPeerFlapping'
];

export const BGP_PLATFORM_ALERT_NAME_SET = new Set<string>(BGP_PLATFORM_ALERT_NAMES);

export const isBgpPlatformAlertName = (name: string): boolean => BGP_PLATFORM_ALERT_NAME_SET.has(name);

/**
 * Discover BGP/BFD platform rules by allowlisted alert name among the netobserv-labelled
 * rules, skipping those already routed via their annotation contextTab (future-proof: once
 * bgp-cloud-connector ships contextTab, those rules flow through the generic path instead).
 */
export const discoverBgpPlatformRules = (groups: AlertsResult['data']['groups']): Rule[] =>
  injectAlertRuleIds(groups).filter(
    r => isBgpPlatformAlertName(r.name) && !parseHealthContextAnnotation(r.annotations).contextTab
  );
