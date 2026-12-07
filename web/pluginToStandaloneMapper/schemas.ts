// Auto-generated on Mon Dec  7 11:27:25 AM CET 2026 by scripts/generate-schemas.sh ; DO NOT EDIT (edit the script instead).
// File only used in tests or dev console

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable max-len */
import { RJSFSchema } from '@rjsf/utils';

// flowCollectorSchema is only used in tests or dev console
export const flowCollectorSchema: RJSFSchema | any = {
  "description": "`FlowCollector` is the schema for the network flows collection API, which pilots and configures the underlying deployments.",
  "properties": {
    "apiVersion": {
      "description": "APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources",
      "type": "string"
    },
    "kind": {
      "description": "Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds",
      "type": "string"
    },
    "metadata": {
      "properties": {
        "name": {
          "pattern": "^cluster$",
          "type": "string"
        }
      },
      "type": "object"
    },
    "spec": {
      "description": "Defines the desired state of the FlowCollector resource.\n<br><br>\n*: the mention of \"unsupported\" or \"deprecated\" for a feature throughout this document means that this feature\nis not officially supported by Red Hat. It might have been, for example, contributed by the community\nand accepted without a formal agreement for maintenance. The product maintainers might provide support\nfor these features, without any guarantee.",
      "properties": {
        "agent": {
          "description": "Agent configuration for flows extraction.",
          "properties": {
            "ebpf": {
              "description": "`ebpf` describes the settings related to the eBPF-based flow reporter when `spec.agent.type` is set to `eBPF`.",
              "properties": {
                "advanced": {
                  "description": "`advanced` allows setting some aspects of the internal configuration of the eBPF agent.\nThis section is aimed mostly for debugging and fine-grained performance optimizations,\nsuch as `GOGC` and `GOMAXPROCS` environment variables. Set these values at your own risk. You can also\noverride the default Linux capabilities from there.",
                  "properties": {
                    "capOverride": {
                      "description": "Linux capabilities override, when not running as privileged. Default capabilities are BPF, PERFMON and NET_ADMIN.\nSYS_ADMIN and/or DAC_OVERRIDE may also be used depending on which features are enabled. `capOverride` replaces these defaults.",
                      "items": {
                        "type": "string"
                      },
                      "type": "array"
                    },
                    "env": {
                      "additionalProperties": {
                        "type": "string"
                      },
                      "description": "`env` allows passing custom environment variables to underlying components. Useful for passing\nsome very concrete performance-tuning options, such as `GOGC` and `GOMAXPROCS`, that should not be\npublicly exposed as part of the FlowCollector descriptor, as they are only useful\nin edge debug or support scenarios.",
                      "type": "object"
                    },
                    "scheduling": {
                      "description": "scheduling controls how the pods are scheduled on nodes.",
                      "properties": {
                        "affinity": {
                          "description": "If specified, the pod's scheduling constraints. For documentation, refer to https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/pod-v1/#scheduling.",
                          "properties": {
                            "nodeAffinity": {
                              "description": "Describes node affinity scheduling rules for the pod.",
                              "properties": {
                                "preferredDuringSchedulingIgnoredDuringExecution": {
                                  "description": "The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n\"weight\" to the sum if the node matches the corresponding matchExpressions; the\nnode(s) with the highest sum are the most preferred.",
                                  "items": {
                                    "description": "An empty preferred scheduling term matches all objects with implicit weight 0\n(i.e. it's a no-op). A null preferred scheduling term matches no objects (i.e. is also a no-op).",
                                    "properties": {
                                      "preference": {
                                        "description": "A node selector term, associated with the corresponding weight.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "A list of node selector requirements by node's labels.",
                                            "items": {
                                              "description": "A node selector requirement is a selector that contains values, a key, and an operator\nthat relates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "The label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchFields": {
                                            "description": "A list of node selector requirements by node's fields.",
                                            "items": {
                                              "description": "A node selector requirement is a selector that contains values, a key, and an operator\nthat relates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "The label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "weight": {
                                        "description": "Weight associated with matching the corresponding nodeSelectorTerm, in the range 1-100.",
                                        "format": "int32",
                                        "type": "integer"
                                      }
                                    },
                                    "required": [
                                      "preference",
                                      "weight"
                                    ],
                                    "type": "object"
                                  },
                                  "type": "array",
                                  "x-kubernetes-list-type": "atomic"
                                },
                                "requiredDuringSchedulingIgnoredDuringExecution": {
                                  "description": "If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to an update), the system\nmay or may not try to eventually evict the pod from its node.",
                                  "properties": {
                                    "nodeSelectorTerms": {
                                      "description": "Required. A list of node selector terms. The terms are ORed.",
                                      "items": {
                                        "description": "A null or empty node selector term matches no objects. The requirements of\nthem are ANDed.\nThe TopologySelectorTerm type implements a subset of the NodeSelectorTerm.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "A list of node selector requirements by node's labels.",
                                            "items": {
                                              "description": "A node selector requirement is a selector that contains values, a key, and an operator\nthat relates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "The label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchFields": {
                                            "description": "A list of node selector requirements by node's fields.",
                                            "items": {
                                              "description": "A node selector requirement is a selector that contains values, a key, and an operator\nthat relates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "The label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "type": "array",
                                      "x-kubernetes-list-type": "atomic"
                                    }
                                  },
                                  "required": [
                                    "nodeSelectorTerms"
                                  ],
                                  "type": "object",
                                  "x-kubernetes-map-type": "atomic"
                                }
                              },
                              "type": "object"
                            },
                            "podAffinity": {
                              "description": "Describes pod affinity scheduling rules (e.g. co-locate this pod in the same node, zone, etc. as some other pod(s)).",
                              "properties": {
                                "preferredDuringSchedulingIgnoredDuringExecution": {
                                  "description": "The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n\"weight\" to the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.",
                                  "items": {
                                    "description": "The weights of all of the matched WeightedPodAffinityTerm fields are added per-node to find the most preferred node(s)",
                                    "properties": {
                                      "podAffinityTerm": {
                                        "description": "Required. A pod affinity term, associated with the corresponding weight.",
                                        "properties": {
                                          "labelSelector": {
                                            "description": "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.",
                                            "properties": {
                                              "matchExpressions": {
                                                "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                                "items": {
                                                  "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                                  "properties": {
                                                    "key": {
                                                      "description": "key is the label key that the selector applies to.",
                                                      "type": "string"
                                                    },
                                                    "operator": {
                                                      "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                      "type": "string"
                                                    },
                                                    "values": {
                                                      "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                      "items": {
                                                        "type": "string"
                                                      },
                                                      "type": "array",
                                                      "x-kubernetes-list-type": "atomic"
                                                    }
                                                  },
                                                  "required": [
                                                    "key",
                                                    "operator"
                                                  ],
                                                  "type": "object"
                                                },
                                                "type": "array",
                                                "x-kubernetes-list-type": "atomic"
                                              },
                                              "matchLabels": {
                                                "additionalProperties": {
                                                  "type": "string"
                                                },
                                                "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                                "type": "object"
                                              }
                                            },
                                            "type": "object",
                                            "x-kubernetes-map-type": "atomic"
                                          },
                                          "matchLabelKeys": {
                                            "description": "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.",
                                            "items": {
                                              "type": "string"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "mismatchLabelKeys": {
                                            "description": "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.",
                                            "items": {
                                              "type": "string"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "namespaceSelector": {
                                            "description": "A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means \"this pod's namespace\".\nAn empty selector ({}) matches all namespaces.",
                                            "properties": {
                                              "matchExpressions": {
                                                "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                                "items": {
                                                  "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                                  "properties": {
                                                    "key": {
                                                      "description": "key is the label key that the selector applies to.",
                                                      "type": "string"
                                                    },
                                                    "operator": {
                                                      "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                      "type": "string"
                                                    },
                                                    "values": {
                                                      "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                      "items": {
                                                        "type": "string"
                                                      },
                                                      "type": "array",
                                                      "x-kubernetes-list-type": "atomic"
                                                    }
                                                  },
                                                  "required": [
                                                    "key",
                                                    "operator"
                                                  ],
                                                  "type": "object"
                                                },
                                                "type": "array",
                                                "x-kubernetes-list-type": "atomic"
                                              },
                                              "matchLabels": {
                                                "additionalProperties": {
                                                  "type": "string"
                                                },
                                                "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                                "type": "object"
                                              }
                                            },
                                            "type": "object",
                                            "x-kubernetes-map-type": "atomic"
                                          },
                                          "namespaces": {
                                            "description": "namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means \"this pod's namespace\".",
                                            "items": {
                                              "type": "string"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "topologyKey": {
                                            "description": "This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.",
                                            "type": "string"
                                          }
                                        },
                                        "required": [
                                          "topologyKey"
                                        ],
                                        "type": "object"
                                      },
                                      "weight": {
                                        "description": "weight associated with matching the corresponding podAffinityTerm,\nin the range 1-100.",
                                        "format": "int32",
                                        "type": "integer"
                                      }
                                    },
                                    "required": [
                                      "podAffinityTerm",
                                      "weight"
                                    ],
                                    "type": "object"
                                  },
                                  "type": "array",
                                  "x-kubernetes-list-type": "atomic"
                                },
                                "requiredDuringSchedulingIgnoredDuringExecution": {
                                  "description": "If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.",
                                  "items": {
                                    "description": "Defines a set of pods (namely those matching the labelSelector\nrelative to the given namespace(s)) that this pod should be\nco-located (affinity) or not co-located (anti-affinity) with,\nwhere co-located is defined as running on a node whose value of\nthe label with key <topologyKey> matches that of any node on which\na pod of the set of pods is running",
                                    "properties": {
                                      "labelSelector": {
                                        "description": "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                            "items": {
                                              "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "key is the label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchLabels": {
                                            "additionalProperties": {
                                              "type": "string"
                                            },
                                            "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                            "type": "object"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "matchLabelKeys": {
                                        "description": "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "mismatchLabelKeys": {
                                        "description": "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "namespaceSelector": {
                                        "description": "A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means \"this pod's namespace\".\nAn empty selector ({}) matches all namespaces.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                            "items": {
                                              "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "key is the label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchLabels": {
                                            "additionalProperties": {
                                              "type": "string"
                                            },
                                            "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                            "type": "object"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "namespaces": {
                                        "description": "namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means \"this pod's namespace\".",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "topologyKey": {
                                        "description": "This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.",
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "topologyKey"
                                    ],
                                    "type": "object"
                                  },
                                  "type": "array",
                                  "x-kubernetes-list-type": "atomic"
                                }
                              },
                              "type": "object"
                            },
                            "podAntiAffinity": {
                              "description": "Describes pod anti-affinity scheduling rules (e.g. avoid putting this pod in the same node, zone, etc. as some other pod(s)).",
                              "properties": {
                                "preferredDuringSchedulingIgnoredDuringExecution": {
                                  "description": "The scheduler will prefer to schedule pods to nodes that satisfy\nthe anti-affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling anti-affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and subtracting\n\"weight\" from the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.",
                                  "items": {
                                    "description": "The weights of all of the matched WeightedPodAffinityTerm fields are added per-node to find the most preferred node(s)",
                                    "properties": {
                                      "podAffinityTerm": {
                                        "description": "Required. A pod affinity term, associated with the corresponding weight.",
                                        "properties": {
                                          "labelSelector": {
                                            "description": "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.",
                                            "properties": {
                                              "matchExpressions": {
                                                "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                                "items": {
                                                  "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                                  "properties": {
                                                    "key": {
                                                      "description": "key is the label key that the selector applies to.",
                                                      "type": "string"
                                                    },
                                                    "operator": {
                                                      "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                      "type": "string"
                                                    },
                                                    "values": {
                                                      "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                      "items": {
                                                        "type": "string"
                                                      },
                                                      "type": "array",
                                                      "x-kubernetes-list-type": "atomic"
                                                    }
                                                  },
                                                  "required": [
                                                    "key",
                                                    "operator"
                                                  ],
                                                  "type": "object"
                                                },
                                                "type": "array",
                                                "x-kubernetes-list-type": "atomic"
                                              },
                                              "matchLabels": {
                                                "additionalProperties": {
                                                  "type": "string"
                                                },
                                                "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                                "type": "object"
                                              }
                                            },
                                            "type": "object",
                                            "x-kubernetes-map-type": "atomic"
                                          },
                                          "matchLabelKeys": {
                                            "description": "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.",
                                            "items": {
                                              "type": "string"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "mismatchLabelKeys": {
                                            "description": "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.",
                                            "items": {
                                              "type": "string"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "namespaceSelector": {
                                            "description": "A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means \"this pod's namespace\".\nAn empty selector ({}) matches all namespaces.",
                                            "properties": {
                                              "matchExpressions": {
                                                "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                                "items": {
                                                  "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                                  "properties": {
                                                    "key": {
                                                      "description": "key is the label key that the selector applies to.",
                                                      "type": "string"
                                                    },
                                                    "operator": {
                                                      "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                      "type": "string"
                                                    },
                                                    "values": {
                                                      "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                      "items": {
                                                        "type": "string"
                                                      },
                                                      "type": "array",
                                                      "x-kubernetes-list-type": "atomic"
                                                    }
                                                  },
                                                  "required": [
                                                    "key",
                                                    "operator"
                                                  ],
                                                  "type": "object"
                                                },
                                                "type": "array",
                                                "x-kubernetes-list-type": "atomic"
                                              },
                                              "matchLabels": {
                                                "additionalProperties": {
                                                  "type": "string"
                                                },
                                                "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                                "type": "object"
                                              }
                                            },
                                            "type": "object",
                                            "x-kubernetes-map-type": "atomic"
                                          },
                                          "namespaces": {
                                            "description": "namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means \"this pod's namespace\".",
                                            "items": {
                                              "type": "string"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "topologyKey": {
                                            "description": "This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.",
                                            "type": "string"
                                          }
                                        },
                                        "required": [
                                          "topologyKey"
                                        ],
                                        "type": "object"
                                      },
                                      "weight": {
                                        "description": "weight associated with matching the corresponding podAffinityTerm,\nin the range 1-100.",
                                        "format": "int32",
                                        "type": "integer"
                                      }
                                    },
                                    "required": [
                                      "podAffinityTerm",
                                      "weight"
                                    ],
                                    "type": "object"
                                  },
                                  "type": "array",
                                  "x-kubernetes-list-type": "atomic"
                                },
                                "requiredDuringSchedulingIgnoredDuringExecution": {
                                  "description": "If the anti-affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the anti-affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.",
                                  "items": {
                                    "description": "Defines a set of pods (namely those matching the labelSelector\nrelative to the given namespace(s)) that this pod should be\nco-located (affinity) or not co-located (anti-affinity) with,\nwhere co-located is defined as running on a node whose value of\nthe label with key <topologyKey> matches that of any node on which\na pod of the set of pods is running",
                                    "properties": {
                                      "labelSelector": {
                                        "description": "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                            "items": {
                                              "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "key is the label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchLabels": {
                                            "additionalProperties": {
                                              "type": "string"
                                            },
                                            "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                            "type": "object"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "matchLabelKeys": {
                                        "description": "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "mismatchLabelKeys": {
                                        "description": "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "namespaceSelector": {
                                        "description": "A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means \"this pod's namespace\".\nAn empty selector ({}) matches all namespaces.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                            "items": {
                                              "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "key is the label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchLabels": {
                                            "additionalProperties": {
                                              "type": "string"
                                            },
                                            "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                            "type": "object"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "namespaces": {
                                        "description": "namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means \"this pod's namespace\".",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "topologyKey": {
                                        "description": "This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.",
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "topologyKey"
                                    ],
                                    "type": "object"
                                  },
                                  "type": "array",
                                  "x-kubernetes-list-type": "atomic"
                                }
                              },
                              "type": "object"
                            }
                          },
                          "type": "object"
                        },
                        "nodeSelector": {
                          "additionalProperties": {
                            "type": "string"
                          },
                          "description": "`nodeSelector` allows scheduling of pods only onto nodes that have each of the specified labels.\nFor documentation, refer to https://kubernetes.io/docs/concepts/configuration/assign-pod-node/.",
                          "type": "object",
                          "x-kubernetes-map-type": "atomic"
                        },
                        "priorityClassName": {
                          "description": "If specified, indicates the pod's priority. For documentation, refer to https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/#how-to-use-priority-and-preemption.\nIf not specified, default priority is used, or zero if there is no default.",
                          "type": "string"
                        },
                        "tolerations": {
                          "description": "`tolerations` is a list of tolerations that allow the pod to schedule onto nodes with matching taints.\nFor documentation, refer to https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/pod-v1/#scheduling.",
                          "items": {
                            "description": "The pod this Toleration is attached to tolerates any taint that matches\nthe triple <key,value,effect> using the matching operator <operator>.",
                            "properties": {
                              "effect": {
                                "description": "Effect indicates the taint effect to match. Empty means match all taint effects.\nWhen specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute.",
                                "type": "string"
                              },
                              "key": {
                                "description": "Key is the taint key that the toleration applies to. Empty means match all taint keys.\nIf the key is empty, operator must be Exists; this combination means to match all values and all keys.",
                                "type": "string"
                              },
                              "operator": {
                                "description": "Operator represents a key's relationship to the value.\nValid operators are Exists, Equal, Lt, and Gt. Defaults to Equal.\nExists is equivalent to wildcard for value, so that a pod can\ntolerate all taints of a particular category.\nLt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators).",
                                "type": "string"
                              },
                              "tolerationSeconds": {
                                "description": "TolerationSeconds represents the period of time the toleration (which must be\nof effect NoExecute, otherwise this field is ignored) tolerates the taint. By default,\nit is not set, which means tolerate the taint forever (do not evict). Zero and\nnegative values will be treated as 0 (evict immediately) by the system.",
                                "format": "int64",
                                "type": "integer"
                              },
                              "value": {
                                "description": "Value is the taint value the toleration matches to.\nIf the operator is Exists, the value should be empty, otherwise just a regular string.",
                                "type": "string"
                              }
                            },
                            "type": "object"
                          },
                          "type": "array"
                        }
                      },
                      "type": "object"
                    }
                  },
                  "type": "object"
                },
                "cacheActiveTimeout": {
                  "description": "`cacheActiveTimeout` is the period during which the agent aggregates flows before sending.\nIncreasing `cacheMaxFlows` and `cacheActiveTimeout` can decrease the network traffic overhead and the CPU load,\nhowever you can expect higher memory consumption and an increased latency in the flow collection. The default is 15s.",
                  "pattern": "^\\d+(ns|ms|s|m)?$",
                  "type": "string"
                },
                "cacheMaxFlows": {
                  "description": "`cacheMaxFlows` is the maximum number of flows in an aggregate; when reached, the reporter sends the flows.\nIncreasing `cacheMaxFlows` and `cacheActiveTimeout` can decrease the network traffic overhead and the CPU load,\nhowever you can expect higher memory consumption and an increased latency in the flow collection. The default is 120K.",
                  "format": "int32",
                  "minimum": 1,
                  "type": "integer"
                },
                "dnsTrackingPorts": {
                  "description": "`dnsTrackingPorts` defines the list of DNS ports to track when DNSTracking feature is enabled.\nFor example: [53, 5353, 8053]. Leave empty to use OpenShift default (53, 5353).\nMaximum 8 ports allowed.",
                  "items": {
                    "format": "int32",
                    "maximum": 65535,
                    "minimum": 1,
                    "type": "integer"
                  },
                  "maxItems": 8,
                  "type": "array"
                },
                "excludeInterfaces": {
                  "description": "`excludeInterfaces` contains the interface names that are excluded from flow tracing.\nAn entry enclosed by slashes, such as `/br-/`, is matched as a regular expression.\nOtherwise it is matched as a case-sensitive string. `lo` is excluded by default.",
                  "items": {
                    "type": "string"
                  },
                  "type": "array"
                },
                "features": {
                  "description": "List of additional features to enable. They are all disabled by default. Enabling additional features might have performance impacts, and may increase permissions granted to the eBPF agent pods. Possible values are:<br>\n- `DNSTracking`: Enable the DNS tracking feature.<br>\n- `EbpfManager`: [Unsupported (*)]. Use eBPF Manager to manage NetObserv eBPF programs. Pre-requisite: the eBPF Manager operator must be installed.<br>\n- `FlowRTT`: Enable flow latency (sRTT) extraction in the eBPF agent from TCP traffic.<br>\n- `IPSec`, to track flows between nodes with IPsec encryption.<br>\n- `NetworkEvents`: Enable the network events monitoring feature, such as correlating flows and network policies. Additional permissions are granted to the eBPF agent pods: CAP_DAC_OVERRIDE, and access to\nthe OVS/OVN host filesystems.<br>\nIt requires using the OVN-Kubernetes network plugin with the Observability feature.<br>\nIMPORTANT: This feature is available as a Technology Preview.<br>\n- `PacketDrop`: Enable the packets drop flows logging feature. Additional permissions are granted to the eBPF agent pods: access to\nthe kernel debug host filesystem.<br>\n- `PacketTranslation`: Enable enriching flows with packet translation information, such as Service NAT.<br>\n- `SecondaryNetworks`, to capture flows from all network namespaces. Additional permissions are granted to the eBPF agent pods: CAP_SYS_ADMIN, and access to\nthe network namespaces host filesystem.<br>\n- `TLSTracking`, to track TLS usage.<br>\n- `UDNMapping`: Enable interfaces mapping to User Defined Networks (UDN). Additional permissions are granted to the eBPF agent pods: CAP_DAC_OVERRIDE, and access to\nthe OVS/OVN host filesystems.<br>\nIt requires using the OVN-Kubernetes network plugin.<br>",
                  "items": {
                    "description": "Agent feature, can be one of:<br>\n- `DNSTracking`, to track specific information on DNS traffic.<br>\n- `EbpfManager`, to enable using eBPF Manager to manage NetObserv eBPF programs. [Unsupported (*)].<br>\n- `FlowRTT`, to track TCP latency.<br>\n- `IPSec`, to track flows between nodes with IPsec encryption.<br>\n- `NetworkEvents`, to track network events [Technology Preview].<br>\n- `PacketDrop`, to track packet drops.<br>\n- `PacketTranslation`, to enrich flows with packets translation information, such as Service NAT.<br>\n- `SecondaryNetworks`, to capture flows from all network namespaces.<br>\n- `TLSTracking`, to track TLS usage.<br>\n- `UDNMapping`, to enable interfaces mapping to UDN.<br>",
                    "enum": [
                      "PacketDrop",
                      "DNSTracking",
                      "FlowRTT",
                      "NetworkEvents",
                      "PacketTranslation",
                      "EbpfManager",
                      "UDNMapping",
                      "IPSec",
                      "TLSTracking",
                      "SecondaryNetworks"
                    ],
                    "type": "string"
                  },
                  "type": "array"
                },
                "flowFilter": {
                  "description": "`flowFilter` defines the eBPF agent configuration regarding flow filtering.",
                  "properties": {
                    "action": {
                      "description": "`action` defines the action to perform on the flows that match the filter. The available options are `Accept`, which is the default, and `Reject`.",
                      "enum": [
                        "Accept",
                        "Reject"
                      ],
                      "type": "string"
                    },
                    "cidr": {
                      "description": "`cidr` defines the IP CIDR to filter flows by.\nExamples: `10.10.10.0/24` or `100:100:100:100::/64`",
                      "type": "string"
                    },
                    "destPorts": {
                      "anyOf": [
                        {
                          "type": "integer"
                        },
                        {
                          "type": "string"
                        }
                      ],
                      "description": "`destPorts` optionally defines the destination ports to filter flows by.\nTo filter a single port, set a single port as an integer value. For example, `destPorts: 80`.\nTo filter a range of ports, use a \"start-end\" range in string format. For example, `destPorts: \"80-100\"`.\nTo filter two ports, use a \"port1,port2\" in string format. For example, `ports: \"80,100\"`.",
                      "x-kubernetes-int-or-string": true
                    },
                    "direction": {
                      "description": "`direction` optionally defines a direction to filter flows by. The available options are `Ingress` and `Egress`.",
                      "enum": [
                        "Ingress",
                        "Egress"
                      ],
                      "type": "string"
                    },
                    "enable": {
                      "description": "Set `enable` to `true` to enable the eBPF flow filtering feature.",
                      "type": "boolean"
                    },
                    "icmpCode": {
                      "description": "`icmpCode`, for Internet Control Message Protocol (ICMP) traffic, optionally defines the ICMP code to filter flows by.",
                      "type": "integer"
                    },
                    "icmpType": {
                      "description": "`icmpType`, for ICMP traffic, optionally defines the ICMP type to filter flows by.",
                      "type": "integer"
                    },
                    "peerCIDR": {
                      "description": "`peerCIDR` defines the Peer IP CIDR to filter flows by.\nExamples: `10.10.10.0/24` or `100:100:100:100::/64`",
                      "type": "string"
                    },
                    "peerIP": {
                      "description": "`peerIP` optionally defines the remote IP address to filter flows by.\nExample: `10.10.10.10`.",
                      "type": "string"
                    },
                    "pktDrops": {
                      "description": "`pktDrops` optionally filters only flows containing packet drops.",
                      "type": "boolean"
                    },
                    "ports": {
                      "anyOf": [
                        {
                          "type": "integer"
                        },
                        {
                          "type": "string"
                        }
                      ],
                      "description": "`ports` optionally defines the ports to filter flows by. It is used both for source and destination ports.\nTo filter a single port, set a single port as an integer value. For example, `ports: 80`.\nTo filter a range of ports, use a \"start-end\" range in string format. For example, `ports: \"80-100\"`.\nTo filter two ports, use a \"port1,port2\" in string format. For example, `ports: \"80,100\"`.",
                      "x-kubernetes-int-or-string": true
                    },
                    "protocol": {
                      "description": "`protocol` optionally defines a protocol to filter flows by. The available options are `TCP`, `UDP`, `ICMP`, `ICMPv6`, and `SCTP`.",
                      "enum": [
                        "TCP",
                        "UDP",
                        "ICMP",
                        "ICMPv6",
                        "SCTP"
                      ],
                      "type": "string"
                    },
                    "rules": {
                      "description": "`rules` defines a list of filtering rules on the eBPF Agents.\nWhen filtering is enabled, by default, flows that don't match any rule are rejected.\nTo change the default, you can define a rule that accepts everything: `{ action: \"Accept\", cidr: \"0.0.0.0/0\" }`, and then refine with rejecting rules.",
                      "items": {
                        "description": "`EBPFFlowFilterRule` defines the desired eBPF agent configuration regarding flow filtering rule.",
                        "properties": {
                          "action": {
                            "description": "`action` defines the action to perform on the flows that match the filter. The available options are `Accept`, which is the default, and `Reject`.",
                            "enum": [
                              "Accept",
                              "Reject"
                            ],
                            "type": "string"
                          },
                          "cidr": {
                            "description": "`cidr` defines the IP CIDR to filter flows by.\nExamples: `10.10.10.0/24` or `100:100:100:100::/64`",
                            "type": "string"
                          },
                          "destPorts": {
                            "anyOf": [
                              {
                                "type": "integer"
                              },
                              {
                                "type": "string"
                              }
                            ],
                            "description": "`destPorts` optionally defines the destination ports to filter flows by.\nTo filter a single port, set a single port as an integer value. For example, `destPorts: 80`.\nTo filter a range of ports, use a \"start-end\" range in string format. For example, `destPorts: \"80-100\"`.\nTo filter two ports, use a \"port1,port2\" in string format. For example, `ports: \"80,100\"`.",
                            "x-kubernetes-int-or-string": true
                          },
                          "direction": {
                            "description": "`direction` optionally defines a direction to filter flows by. The available options are `Ingress` and `Egress`.",
                            "enum": [
                              "Ingress",
                              "Egress"
                            ],
                            "type": "string"
                          },
                          "icmpCode": {
                            "description": "`icmpCode`, for Internet Control Message Protocol (ICMP) traffic, optionally defines the ICMP code to filter flows by.",
                            "type": "integer"
                          },
                          "icmpType": {
                            "description": "`icmpType`, for ICMP traffic, optionally defines the ICMP type to filter flows by.",
                            "type": "integer"
                          },
                          "peerCIDR": {
                            "description": "`peerCIDR` defines the Peer IP CIDR to filter flows by.\nExamples: `10.10.10.0/24` or `100:100:100:100::/64`",
                            "type": "string"
                          },
                          "peerIP": {
                            "description": "`peerIP` optionally defines the remote IP address to filter flows by.\nExample: `10.10.10.10`.",
                            "type": "string"
                          },
                          "pktDrops": {
                            "description": "`pktDrops` optionally filters only flows containing packet drops.",
                            "type": "boolean"
                          },
                          "ports": {
                            "anyOf": [
                              {
                                "type": "integer"
                              },
                              {
                                "type": "string"
                              }
                            ],
                            "description": "`ports` optionally defines the ports to filter flows by. It is used both for source and destination ports.\nTo filter a single port, set a single port as an integer value. For example, `ports: 80`.\nTo filter a range of ports, use a \"start-end\" range in string format. For example, `ports: \"80-100\"`.\nTo filter two ports, use a \"port1,port2\" in string format. For example, `ports: \"80,100\"`.",
                            "x-kubernetes-int-or-string": true
                          },
                          "protocol": {
                            "description": "`protocol` optionally defines a protocol to filter flows by. The available options are `TCP`, `UDP`, `ICMP`, `ICMPv6`, and `SCTP`.",
                            "enum": [
                              "TCP",
                              "UDP",
                              "ICMP",
                              "ICMPv6",
                              "SCTP"
                            ],
                            "type": "string"
                          },
                          "sampling": {
                            "description": "`sampling` is the sampling interval for the matched packets, overriding the global sampling defined at `spec.agent.ebpf.sampling`.",
                            "format": "int32",
                            "type": "integer"
                          },
                          "sourcePorts": {
                            "anyOf": [
                              {
                                "type": "integer"
                              },
                              {
                                "type": "string"
                              }
                            ],
                            "description": "`sourcePorts` optionally defines the source ports to filter flows by.\nTo filter a single port, set a single port as an integer value. For example, `sourcePorts: 80`.\nTo filter a range of ports, use a \"start-end\" range in string format. For example, `sourcePorts: \"80-100\"`.\nTo filter two ports, use a \"port1,port2\" in string format. For example, `ports: \"80,100\"`.",
                            "x-kubernetes-int-or-string": true
                          },
                          "tcpFlags": {
                            "description": "`tcpFlags` optionally defines TCP flags to filter flows by.\nIn addition to the standard flags (RFC-9293), you can also filter by one of the three following combinations: `SYN-ACK`, `FIN-ACK`, and `RST-ACK`.",
                            "enum": [
                              "SYN",
                              "SYN-ACK",
                              "ACK",
                              "FIN",
                              "RST",
                              "URG",
                              "ECE",
                              "CWR",
                              "FIN-ACK",
                              "RST-ACK"
                            ],
                            "type": "string"
                          }
                        },
                        "type": "object"
                      },
                      "maxItems": 16,
                      "minItems": 1,
                      "type": "array"
                    },
                    "sampling": {
                      "description": "`sampling` is the sampling interval for the matched packets, overriding the global sampling defined at `spec.agent.ebpf.sampling`.",
                      "format": "int32",
                      "type": "integer"
                    },
                    "sourcePorts": {
                      "anyOf": [
                        {
                          "type": "integer"
                        },
                        {
                          "type": "string"
                        }
                      ],
                      "description": "`sourcePorts` optionally defines the source ports to filter flows by.\nTo filter a single port, set a single port as an integer value. For example, `sourcePorts: 80`.\nTo filter a range of ports, use a \"start-end\" range in string format. For example, `sourcePorts: \"80-100\"`.\nTo filter two ports, use a \"port1,port2\" in string format. For example, `ports: \"80,100\"`.",
                      "x-kubernetes-int-or-string": true
                    },
                    "tcpFlags": {
                      "description": "`tcpFlags` optionally defines TCP flags to filter flows by.\nIn addition to the standard flags (RFC-9293), you can also filter by one of the three following combinations: `SYN-ACK`, `FIN-ACK`, and `RST-ACK`.",
                      "enum": [
                        "SYN",
                        "SYN-ACK",
                        "ACK",
                        "FIN",
                        "RST",
                        "URG",
                        "ECE",
                        "CWR",
                        "FIN-ACK",
                        "RST-ACK"
                      ],
                      "type": "string"
                    }
                  },
                  "type": "object"
                },
                "imagePullPolicy": {
                  "description": "`imagePullPolicy` is the Kubernetes pull policy for the image defined above",
                  "enum": [
                    "IfNotPresent",
                    "Always",
                    "Never"
                  ],
                  "type": "string"
                },
                "interfaces": {
                  "description": "`interfaces` contains the interface names from where flows are collected. If empty, the agent\nfetches all the interfaces in the system, excepting the ones listed in `excludeInterfaces`.\nAn entry enclosed by slashes, such as `/br-/`, is matched as a regular expression.\nOtherwise it is matched as a case-sensitive string.",
                  "items": {
                    "type": "string"
                  },
                  "type": "array"
                },
                "kafkaBatchSize": {
                  "description": "`kafkaBatchSize` limits the maximum size of a request in bytes before being sent to a partition. Ignored when not using Kafka. Default: 1MB.",
                  "type": "integer"
                },
                "logLevel": {
                  "description": "`logLevel` defines the log level for the NetObserv eBPF Agent",
                  "enum": [
                    "trace",
                    "debug",
                    "info",
                    "warn",
                    "error",
                    "fatal",
                    "panic"
                  ],
                  "type": "string"
                },
                "metrics": {
                  "description": "`metrics` defines the eBPF agent configuration regarding metrics.",
                  "properties": {
                    "disableAlerts": {
                      "description": "`disableAlerts` is a list of alerts that should be disabled.\nPossible values are:<br>\n`NetObservDroppedFlows`, which is triggered when the eBPF agent is missing packets or flows, such as when the BPF hashmap is busy or full, or the capacity limiter is being triggered.<br>",
                      "items": {
                        "description": "Name of an eBPF agent alert.\nPossible values are:<br>\n`NetObservDroppedFlows`, which is triggered when the eBPF agent is missing packets or flows, such as when the BPF hashmap is busy or full, or the capacity limiter is being triggered.<br>",
                        "enum": [
                          "NetObservDroppedFlows"
                        ],
                        "type": "string"
                      },
                      "type": "array"
                    },
                    "enable": {
                      "description": "Set `enable` to `false` to disable eBPF agent metrics collection. It is enabled by default.",
                      "type": "boolean"
                    },
                    "server": {
                      "description": "Metrics server endpoint configuration for the Prometheus scraper.",
                      "properties": {
                        "port": {
                          "description": "The metrics server HTTP port.",
                          "format": "int32",
                          "maximum": 65535,
                          "minimum": 1,
                          "type": "integer"
                        },
                        "scrapeInterval": {
                          "description": "Prometheus scraping interval, how often metrics are pulled.",
                          "format": "duration",
                          "type": "string"
                        },
                        "tls": {
                          "description": "TLS configuration.",
                          "properties": {
                            "insecureSkipVerify": {
                              "default": false,
                              "description": "`insecureSkipVerify` allows skipping client-side verification of the provided certificate.\nIf set to `true`, the `providedCaFile` field is ignored. For security, this should not be used other than for testing or demo.",
                              "type": "boolean"
                            },
                            "provided": {
                              "description": "TLS configuration when `type` is set to `Provided`.",
                              "properties": {
                                "certFile": {
                                  "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                                  "type": "string"
                                },
                                "certKey": {
                                  "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                                  "type": "string"
                                },
                                "name": {
                                  "description": "Name of the config map or secret containing certificates.",
                                  "type": "string"
                                },
                                "namespace": {
                                  "default": "",
                                  "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                                  "type": "string"
                                },
                                "type": {
                                  "description": "Type for the certificate reference: `configmap` or `secret`.",
                                  "enum": [
                                    "configmap",
                                    "secret"
                                  ],
                                  "type": "string"
                                }
                              },
                              "type": "object"
                            },
                            "providedCaFile": {
                              "description": "Reference to the CA file when `type` is set to `Provided`.",
                              "properties": {
                                "file": {
                                  "description": "File name within the config map or secret.",
                                  "type": "string"
                                },
                                "name": {
                                  "description": "Name of the config map or secret containing the file.",
                                  "type": "string"
                                },
                                "namespace": {
                                  "default": "",
                                  "description": "Namespace of the config map or secret containing the file. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                                  "type": "string"
                                },
                                "type": {
                                  "description": "Type for the file reference: `configmap` or `secret`.",
                                  "enum": [
                                    "configmap",
                                    "secret"
                                  ],
                                  "type": "string"
                                }
                              },
                              "type": "object"
                            },
                            "type": {
                              "description": "Select the type of TLS configuration:<br>\n- `Disabled` (default) to not configure TLS for the endpoint.\n- `Provided` to manually provide cert file and a key file. [Unsupported (*)].\n- `Auto` to use OpenShift auto generated certificate using annotations.",
                              "enum": [
                                "Disabled",
                                "Provided",
                                "Auto"
                              ],
                              "type": "string"
                            }
                          },
                          "type": "object"
                        }
                      },
                      "type": "object"
                    }
                  },
                  "type": "object"
                },
                "privileged": {
                  "description": "`privileged` grants full privileges to the eBPF Agent container. As it weakens the security model,\nit should only be enabled as a last resort, if the agents cannot run otherwise.\nWhen unset or set to `false`, the operator sets granular capabilities (BPF, PERFMON, NET_ADMIN and possibly SYS_ADMIN and DAC_OVERRIDE) to the container.\nCapabilities can be overridden through `advanced.capOverride`: this should be preferred over granting full privileges.\nWhen privileged mode is on, the `SecondaryNetworks` feature is also implicitly enabled.",
                  "type": "boolean"
                },
                "resources": {
                  "description": "`resources` are the compute resources required by this container.\nFor more information, see https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
                  "properties": {
                    "claims": {
                      "description": "Claims lists the names of resources, defined in spec.resourceClaims,\nthat are used by this container.\n\nThis field depends on the\nDynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers.",
                      "items": {
                        "description": "ResourceClaim references one entry in PodSpec.ResourceClaims.",
                        "properties": {
                          "name": {
                            "description": "Name must match the name of one entry in pod.spec.resourceClaims of\nthe Pod where this field is used. It makes that resource available\ninside a container.",
                            "type": "string"
                          },
                          "request": {
                            "description": "Request is the name chosen for a request in the referenced claim.\nIf empty, everything from the claim is made available, otherwise\nonly the result of this request.",
                            "type": "string"
                          }
                        },
                        "required": [
                          "name"
                        ],
                        "type": "object"
                      },
                      "type": "array",
                      "x-kubernetes-list-map-keys": [
                        "name"
                      ],
                      "x-kubernetes-list-type": "map"
                    },
                    "limits": {
                      "additionalProperties": {
                        "anyOf": [
                          {
                            "type": "integer"
                          },
                          {
                            "type": "string"
                          }
                        ],
                        "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                        "x-kubernetes-int-or-string": true
                      },
                      "description": "Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
                      "type": "object"
                    },
                    "requests": {
                      "additionalProperties": {
                        "anyOf": [
                          {
                            "type": "integer"
                          },
                          {
                            "type": "string"
                          }
                        ],
                        "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                        "x-kubernetes-int-or-string": true
                      },
                      "description": "Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
                      "type": "object"
                    }
                  },
                  "type": "object"
                },
                "sampling": {
                  "description": "Sampling interval of the eBPF probe. 100 means one packet on 100 is sent. 0 or 1 means all packets are sampled.",
                  "format": "int32",
                  "minimum": 0,
                  "type": "integer"
                }
              },
              "type": "object"
            },
            "ipfix": {
              "description": "`ipfix` describes the settings related to the IPFIX-based flow reporter when `spec.agent.type` is set to `IPFIX`.\n\nDeprecated: only `eBPF` remains supported.",
              "properties": {
                "cacheActiveTimeout": {
                  "description": "`cacheActiveTimeout` is the max period during which the reporter aggregates flows before sending.",
                  "pattern": "^\\d+(ns|ms|s|m)?$",
                  "type": "string"
                },
                "cacheMaxFlows": {
                  "description": "`cacheMaxFlows` is the max number of flows in an aggregate; when reached, the reporter sends the flows.",
                  "format": "int32",
                  "minimum": 0,
                  "type": "integer"
                },
                "clusterNetworkOperator": {
                  "description": "`clusterNetworkOperator` defines the settings related to the Cluster Network Operator, when available.",
                  "properties": {
                    "namespace": {
                      "description": "Namespace  where the config map is going to be deployed.",
                      "type": "string"
                    }
                  },
                  "type": "object"
                },
                "forceSampleAll": {
                  "description": "`forceSampleAll` allows disabling sampling in the IPFIX-based flow reporter.\nIt is not recommended to sample all the traffic with IPFIX, as it might generate cluster instability.\nIf you REALLY want to do that, set this flag to `true`. Use at your own risk.\nWhen it is set to `true`, the value of `sampling` is ignored.",
                  "type": "boolean"
                },
                "ovnKubernetes": {
                  "description": "`ovnKubernetes` defines the settings of the OVN-Kubernetes network plugin, when available.\nThis configuration is used when using upstream OVN's IPFIX exports.",
                  "properties": {
                    "containerName": {
                      "default": "ovnkube-node",
                      "description": "`containerName` defines the name of the container to configure for IPFIX.",
                      "type": "string"
                    },
                    "daemonSetName": {
                      "default": "ovnkube-node",
                      "description": "`daemonSetName` defines the name of the DaemonSet controlling the OVN-Kubernetes pods.",
                      "type": "string"
                    },
                    "namespace": {
                      "default": "ovn-kubernetes",
                      "description": "Namespace where OVN-Kubernetes pods are deployed.",
                      "type": "string"
                    }
                  },
                  "type": "object"
                },
                "sampling": {
                  "description": "`sampling` is the sampling interval on the reporter. 100 means one flow on 100 is sent.\nTo ensure cluster stability, it is not possible to set a value below 2.\nIf you really want to sample every packet, which might impact the cluster stability,\nrefer to `forceSampleAll`. Alternatively, you can use the eBPF Agent instead of IPFIX.",
                  "format": "int32",
                  "minimum": 2,
                  "type": "integer"
                }
              },
              "type": "object"
            },
            "type": {
              "default": "eBPF",
              "description": "`type` selects the flows tracing agent.\n\nDeprecated: Previously, this field allowed to select between `eBPF` or `IPFIX`.\nOnly `eBPF` is allowed now, so this field is deprecated and is planned for removal in a future version of the API.",
              "enum": [
                "eBPF",
                "IPFIX"
              ],
              "type": "string"
            }
          },
          "type": "object"
        },
        "consolePlugin": {
          "description": "`consolePlugin` defines the settings related to the OpenShift Console plugin.",
          "properties": {
            "advanced": {
              "description": "`advanced` allows setting some aspects of the internal configuration of the console plugin.\nThis section is aimed mostly for debugging and fine-grained performance optimizations,\nsuch as `GOGC` and `GOMAXPROCS` environment variables. Set these values at your own risk.",
              "properties": {
                "args": {
                  "description": "`args` allows passing custom arguments to underlying components. Useful for overriding\nsome parameters, such as a URL or a configuration path, that should not be\npublicly exposed as part of the FlowCollector descriptor, as they are only useful\nin edge debug or support scenarios.",
                  "items": {
                    "type": "string"
                  },
                  "type": "array"
                },
                "env": {
                  "additionalProperties": {
                    "type": "string"
                  },
                  "description": "`env` allows passing custom environment variables to underlying components. Useful for passing\nsome very concrete performance-tuning options, such as `GOGC` and `GOMAXPROCS`, that should not be\npublicly exposed as part of the FlowCollector descriptor, as they are only useful\nin edge debug or support scenarios.",
                  "type": "object"
                },
                "port": {
                  "default": 9001,
                  "description": "`port` is the plugin service port. Do not use 9002, which is reserved for metrics.",
                  "format": "int32",
                  "maximum": 65535,
                  "minimum": 1,
                  "type": "integer"
                },
                "register": {
                  "default": true,
                  "description": "`register` allows, when set to `true`, to automatically register the provided console plugin with the OpenShift Console operator.\nWhen set to `false`, you can still register it manually by editing console.operator.openshift.io/cluster with the following command:\n`oc patch console.operator.openshift.io cluster --type='json' -p '[{\"op\": \"add\", \"path\": \"/spec/plugins/-\", \"value\": \"netobserv-plugin\"}]'`",
                  "type": "boolean"
                },
                "scheduling": {
                  "description": "`scheduling` controls how the pods are scheduled on nodes.",
                  "properties": {
                    "affinity": {
                      "description": "If specified, the pod's scheduling constraints. For documentation, refer to https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/pod-v1/#scheduling.",
                      "properties": {
                        "nodeAffinity": {
                          "description": "Describes node affinity scheduling rules for the pod.",
                          "properties": {
                            "preferredDuringSchedulingIgnoredDuringExecution": {
                              "description": "The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n\"weight\" to the sum if the node matches the corresponding matchExpressions; the\nnode(s) with the highest sum are the most preferred.",
                              "items": {
                                "description": "An empty preferred scheduling term matches all objects with implicit weight 0\n(i.e. it's a no-op). A null preferred scheduling term matches no objects (i.e. is also a no-op).",
                                "properties": {
                                  "preference": {
                                    "description": "A node selector term, associated with the corresponding weight.",
                                    "properties": {
                                      "matchExpressions": {
                                        "description": "A list of node selector requirements by node's labels.",
                                        "items": {
                                          "description": "A node selector requirement is a selector that contains values, a key, and an operator\nthat relates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "The label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "matchFields": {
                                        "description": "A list of node selector requirements by node's fields.",
                                        "items": {
                                          "description": "A node selector requirement is a selector that contains values, a key, and an operator\nthat relates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "The label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      }
                                    },
                                    "type": "object",
                                    "x-kubernetes-map-type": "atomic"
                                  },
                                  "weight": {
                                    "description": "Weight associated with matching the corresponding nodeSelectorTerm, in the range 1-100.",
                                    "format": "int32",
                                    "type": "integer"
                                  }
                                },
                                "required": [
                                  "preference",
                                  "weight"
                                ],
                                "type": "object"
                              },
                              "type": "array",
                              "x-kubernetes-list-type": "atomic"
                            },
                            "requiredDuringSchedulingIgnoredDuringExecution": {
                              "description": "If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to an update), the system\nmay or may not try to eventually evict the pod from its node.",
                              "properties": {
                                "nodeSelectorTerms": {
                                  "description": "Required. A list of node selector terms. The terms are ORed.",
                                  "items": {
                                    "description": "A null or empty node selector term matches no objects. The requirements of\nthem are ANDed.\nThe TopologySelectorTerm type implements a subset of the NodeSelectorTerm.",
                                    "properties": {
                                      "matchExpressions": {
                                        "description": "A list of node selector requirements by node's labels.",
                                        "items": {
                                          "description": "A node selector requirement is a selector that contains values, a key, and an operator\nthat relates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "The label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "matchFields": {
                                        "description": "A list of node selector requirements by node's fields.",
                                        "items": {
                                          "description": "A node selector requirement is a selector that contains values, a key, and an operator\nthat relates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "The label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      }
                                    },
                                    "type": "object",
                                    "x-kubernetes-map-type": "atomic"
                                  },
                                  "type": "array",
                                  "x-kubernetes-list-type": "atomic"
                                }
                              },
                              "required": [
                                "nodeSelectorTerms"
                              ],
                              "type": "object",
                              "x-kubernetes-map-type": "atomic"
                            }
                          },
                          "type": "object"
                        },
                        "podAffinity": {
                          "description": "Describes pod affinity scheduling rules (e.g. co-locate this pod in the same node, zone, etc. as some other pod(s)).",
                          "properties": {
                            "preferredDuringSchedulingIgnoredDuringExecution": {
                              "description": "The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n\"weight\" to the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.",
                              "items": {
                                "description": "The weights of all of the matched WeightedPodAffinityTerm fields are added per-node to find the most preferred node(s)",
                                "properties": {
                                  "podAffinityTerm": {
                                    "description": "Required. A pod affinity term, associated with the corresponding weight.",
                                    "properties": {
                                      "labelSelector": {
                                        "description": "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                            "items": {
                                              "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "key is the label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchLabels": {
                                            "additionalProperties": {
                                              "type": "string"
                                            },
                                            "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                            "type": "object"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "matchLabelKeys": {
                                        "description": "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "mismatchLabelKeys": {
                                        "description": "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "namespaceSelector": {
                                        "description": "A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means \"this pod's namespace\".\nAn empty selector ({}) matches all namespaces.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                            "items": {
                                              "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "key is the label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchLabels": {
                                            "additionalProperties": {
                                              "type": "string"
                                            },
                                            "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                            "type": "object"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "namespaces": {
                                        "description": "namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means \"this pod's namespace\".",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "topologyKey": {
                                        "description": "This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.",
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "topologyKey"
                                    ],
                                    "type": "object"
                                  },
                                  "weight": {
                                    "description": "weight associated with matching the corresponding podAffinityTerm,\nin the range 1-100.",
                                    "format": "int32",
                                    "type": "integer"
                                  }
                                },
                                "required": [
                                  "podAffinityTerm",
                                  "weight"
                                ],
                                "type": "object"
                              },
                              "type": "array",
                              "x-kubernetes-list-type": "atomic"
                            },
                            "requiredDuringSchedulingIgnoredDuringExecution": {
                              "description": "If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.",
                              "items": {
                                "description": "Defines a set of pods (namely those matching the labelSelector\nrelative to the given namespace(s)) that this pod should be\nco-located (affinity) or not co-located (anti-affinity) with,\nwhere co-located is defined as running on a node whose value of\nthe label with key <topologyKey> matches that of any node on which\na pod of the set of pods is running",
                                "properties": {
                                  "labelSelector": {
                                    "description": "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.",
                                    "properties": {
                                      "matchExpressions": {
                                        "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                        "items": {
                                          "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "key is the label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "matchLabels": {
                                        "additionalProperties": {
                                          "type": "string"
                                        },
                                        "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                        "type": "object"
                                      }
                                    },
                                    "type": "object",
                                    "x-kubernetes-map-type": "atomic"
                                  },
                                  "matchLabelKeys": {
                                    "description": "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.",
                                    "items": {
                                      "type": "string"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "mismatchLabelKeys": {
                                    "description": "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.",
                                    "items": {
                                      "type": "string"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "namespaceSelector": {
                                    "description": "A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means \"this pod's namespace\".\nAn empty selector ({}) matches all namespaces.",
                                    "properties": {
                                      "matchExpressions": {
                                        "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                        "items": {
                                          "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "key is the label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "matchLabels": {
                                        "additionalProperties": {
                                          "type": "string"
                                        },
                                        "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                        "type": "object"
                                      }
                                    },
                                    "type": "object",
                                    "x-kubernetes-map-type": "atomic"
                                  },
                                  "namespaces": {
                                    "description": "namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means \"this pod's namespace\".",
                                    "items": {
                                      "type": "string"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "topologyKey": {
                                    "description": "This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.",
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "topologyKey"
                                ],
                                "type": "object"
                              },
                              "type": "array",
                              "x-kubernetes-list-type": "atomic"
                            }
                          },
                          "type": "object"
                        },
                        "podAntiAffinity": {
                          "description": "Describes pod anti-affinity scheduling rules (e.g. avoid putting this pod in the same node, zone, etc. as some other pod(s)).",
                          "properties": {
                            "preferredDuringSchedulingIgnoredDuringExecution": {
                              "description": "The scheduler will prefer to schedule pods to nodes that satisfy\nthe anti-affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling anti-affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and subtracting\n\"weight\" from the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.",
                              "items": {
                                "description": "The weights of all of the matched WeightedPodAffinityTerm fields are added per-node to find the most preferred node(s)",
                                "properties": {
                                  "podAffinityTerm": {
                                    "description": "Required. A pod affinity term, associated with the corresponding weight.",
                                    "properties": {
                                      "labelSelector": {
                                        "description": "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                            "items": {
                                              "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "key is the label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchLabels": {
                                            "additionalProperties": {
                                              "type": "string"
                                            },
                                            "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                            "type": "object"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "matchLabelKeys": {
                                        "description": "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "mismatchLabelKeys": {
                                        "description": "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "namespaceSelector": {
                                        "description": "A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means \"this pod's namespace\".\nAn empty selector ({}) matches all namespaces.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                            "items": {
                                              "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "key is the label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchLabels": {
                                            "additionalProperties": {
                                              "type": "string"
                                            },
                                            "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                            "type": "object"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "namespaces": {
                                        "description": "namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means \"this pod's namespace\".",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "topologyKey": {
                                        "description": "This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.",
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "topologyKey"
                                    ],
                                    "type": "object"
                                  },
                                  "weight": {
                                    "description": "weight associated with matching the corresponding podAffinityTerm,\nin the range 1-100.",
                                    "format": "int32",
                                    "type": "integer"
                                  }
                                },
                                "required": [
                                  "podAffinityTerm",
                                  "weight"
                                ],
                                "type": "object"
                              },
                              "type": "array",
                              "x-kubernetes-list-type": "atomic"
                            },
                            "requiredDuringSchedulingIgnoredDuringExecution": {
                              "description": "If the anti-affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the anti-affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.",
                              "items": {
                                "description": "Defines a set of pods (namely those matching the labelSelector\nrelative to the given namespace(s)) that this pod should be\nco-located (affinity) or not co-located (anti-affinity) with,\nwhere co-located is defined as running on a node whose value of\nthe label with key <topologyKey> matches that of any node on which\na pod of the set of pods is running",
                                "properties": {
                                  "labelSelector": {
                                    "description": "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.",
                                    "properties": {
                                      "matchExpressions": {
                                        "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                        "items": {
                                          "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "key is the label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "matchLabels": {
                                        "additionalProperties": {
                                          "type": "string"
                                        },
                                        "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                        "type": "object"
                                      }
                                    },
                                    "type": "object",
                                    "x-kubernetes-map-type": "atomic"
                                  },
                                  "matchLabelKeys": {
                                    "description": "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.",
                                    "items": {
                                      "type": "string"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "mismatchLabelKeys": {
                                    "description": "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.",
                                    "items": {
                                      "type": "string"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "namespaceSelector": {
                                    "description": "A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means \"this pod's namespace\".\nAn empty selector ({}) matches all namespaces.",
                                    "properties": {
                                      "matchExpressions": {
                                        "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                        "items": {
                                          "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "key is the label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "matchLabels": {
                                        "additionalProperties": {
                                          "type": "string"
                                        },
                                        "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                        "type": "object"
                                      }
                                    },
                                    "type": "object",
                                    "x-kubernetes-map-type": "atomic"
                                  },
                                  "namespaces": {
                                    "description": "namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means \"this pod's namespace\".",
                                    "items": {
                                      "type": "string"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "topologyKey": {
                                    "description": "This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.",
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "topologyKey"
                                ],
                                "type": "object"
                              },
                              "type": "array",
                              "x-kubernetes-list-type": "atomic"
                            }
                          },
                          "type": "object"
                        }
                      },
                      "type": "object"
                    },
                    "nodeSelector": {
                      "additionalProperties": {
                        "type": "string"
                      },
                      "description": "`nodeSelector` allows scheduling of pods only onto nodes that have each of the specified labels.\nFor documentation, refer to https://kubernetes.io/docs/concepts/configuration/assign-pod-node/.",
                      "type": "object",
                      "x-kubernetes-map-type": "atomic"
                    },
                    "priorityClassName": {
                      "description": "If specified, indicates the pod's priority. For documentation, refer to https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/#how-to-use-priority-and-preemption.\nIf not specified, default priority is used, or zero if there is no default.",
                      "type": "string"
                    },
                    "tolerations": {
                      "description": "`tolerations` is a list of tolerations that allow the pod to schedule onto nodes with matching taints.\nFor documentation, refer to https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/pod-v1/#scheduling.",
                      "items": {
                        "description": "The pod this Toleration is attached to tolerates any taint that matches\nthe triple <key,value,effect> using the matching operator <operator>.",
                        "properties": {
                          "effect": {
                            "description": "Effect indicates the taint effect to match. Empty means match all taint effects.\nWhen specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute.",
                            "type": "string"
                          },
                          "key": {
                            "description": "Key is the taint key that the toleration applies to. Empty means match all taint keys.\nIf the key is empty, operator must be Exists; this combination means to match all values and all keys.",
                            "type": "string"
                          },
                          "operator": {
                            "description": "Operator represents a key's relationship to the value.\nValid operators are Exists, Equal, Lt, and Gt. Defaults to Equal.\nExists is equivalent to wildcard for value, so that a pod can\ntolerate all taints of a particular category.\nLt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators).",
                            "type": "string"
                          },
                          "tolerationSeconds": {
                            "description": "TolerationSeconds represents the period of time the toleration (which must be\nof effect NoExecute, otherwise this field is ignored) tolerates the taint. By default,\nit is not set, which means tolerate the taint forever (do not evict). Zero and\nnegative values will be treated as 0 (evict immediately) by the system.",
                            "format": "int64",
                            "type": "integer"
                          },
                          "value": {
                            "description": "Value is the taint value the toleration matches to.\nIf the operator is Exists, the value should be empty, otherwise just a regular string.",
                            "type": "string"
                          }
                        },
                        "type": "object"
                      },
                      "type": "array"
                    }
                  },
                  "type": "object"
                }
              },
              "type": "object"
            },
            "autoscaler": {
              "description": "`autoscaler`: spec of a horizontal pod autoscaler to set up for the web console Deployment.\n\nDeprecated: managed autoscaler will be removed in a future version. You may configure instead an autoscaler of your choice, and set `spec.consolePlugin.unmanagedReplicas` to `true`.",
              "properties": {
                "maxReplicas": {
                  "default": 3,
                  "description": "`maxReplicas` is the upper limit for the number of pods that can be set by the autoscaler; cannot be smaller than MinReplicas.",
                  "format": "int32",
                  "type": "integer"
                },
                "metrics": {
                  "description": "Metrics used by the pod autoscaler. For documentation, refer to https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/horizontal-pod-autoscaler-v2/",
                  "items": {
                    "properties": {
                      "containerResource": {
                        "properties": {
                          "container": {
                            "type": "string"
                          },
                          "name": {
                            "type": "string"
                          },
                          "target": {
                            "properties": {
                              "averageUtilization": {
                                "format": "int32",
                                "type": "integer"
                              },
                              "averageValue": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              },
                              "type": {
                                "type": "string"
                              },
                              "value": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              }
                            },
                            "required": [
                              "type"
                            ],
                            "type": "object"
                          }
                        },
                        "required": [
                          "container",
                          "name",
                          "target"
                        ],
                        "type": "object"
                      },
                      "external": {
                        "properties": {
                          "metric": {
                            "properties": {
                              "name": {
                                "type": "string"
                              },
                              "selector": {
                                "properties": {
                                  "matchExpressions": {
                                    "items": {
                                      "properties": {
                                        "key": {
                                          "type": "string"
                                        },
                                        "operator": {
                                          "type": "string"
                                        },
                                        "values": {
                                          "items": {
                                            "type": "string"
                                          },
                                          "type": "array",
                                          "x-kubernetes-list-type": "atomic"
                                        }
                                      },
                                      "required": [
                                        "key",
                                        "operator"
                                      ],
                                      "type": "object"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "matchLabels": {
                                    "additionalProperties": {
                                      "type": "string"
                                    },
                                    "type": "object"
                                  }
                                },
                                "type": "object",
                                "x-kubernetes-map-type": "atomic"
                              }
                            },
                            "required": [
                              "name"
                            ],
                            "type": "object"
                          },
                          "target": {
                            "properties": {
                              "averageUtilization": {
                                "format": "int32",
                                "type": "integer"
                              },
                              "averageValue": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              },
                              "type": {
                                "type": "string"
                              },
                              "value": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              }
                            },
                            "required": [
                              "type"
                            ],
                            "type": "object"
                          }
                        },
                        "required": [
                          "metric",
                          "target"
                        ],
                        "type": "object"
                      },
                      "object": {
                        "properties": {
                          "describedObject": {
                            "properties": {
                              "apiVersion": {
                                "type": "string"
                              },
                              "kind": {
                                "type": "string"
                              },
                              "name": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "kind",
                              "name"
                            ],
                            "type": "object"
                          },
                          "metric": {
                            "properties": {
                              "name": {
                                "type": "string"
                              },
                              "selector": {
                                "properties": {
                                  "matchExpressions": {
                                    "items": {
                                      "properties": {
                                        "key": {
                                          "type": "string"
                                        },
                                        "operator": {
                                          "type": "string"
                                        },
                                        "values": {
                                          "items": {
                                            "type": "string"
                                          },
                                          "type": "array",
                                          "x-kubernetes-list-type": "atomic"
                                        }
                                      },
                                      "required": [
                                        "key",
                                        "operator"
                                      ],
                                      "type": "object"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "matchLabels": {
                                    "additionalProperties": {
                                      "type": "string"
                                    },
                                    "type": "object"
                                  }
                                },
                                "type": "object",
                                "x-kubernetes-map-type": "atomic"
                              }
                            },
                            "required": [
                              "name"
                            ],
                            "type": "object"
                          },
                          "target": {
                            "properties": {
                              "averageUtilization": {
                                "format": "int32",
                                "type": "integer"
                              },
                              "averageValue": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              },
                              "type": {
                                "type": "string"
                              },
                              "value": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              }
                            },
                            "required": [
                              "type"
                            ],
                            "type": "object"
                          }
                        },
                        "required": [
                          "describedObject",
                          "metric",
                          "target"
                        ],
                        "type": "object"
                      },
                      "pods": {
                        "properties": {
                          "metric": {
                            "properties": {
                              "name": {
                                "type": "string"
                              },
                              "selector": {
                                "properties": {
                                  "matchExpressions": {
                                    "items": {
                                      "properties": {
                                        "key": {
                                          "type": "string"
                                        },
                                        "operator": {
                                          "type": "string"
                                        },
                                        "values": {
                                          "items": {
                                            "type": "string"
                                          },
                                          "type": "array",
                                          "x-kubernetes-list-type": "atomic"
                                        }
                                      },
                                      "required": [
                                        "key",
                                        "operator"
                                      ],
                                      "type": "object"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "matchLabels": {
                                    "additionalProperties": {
                                      "type": "string"
                                    },
                                    "type": "object"
                                  }
                                },
                                "type": "object",
                                "x-kubernetes-map-type": "atomic"
                              }
                            },
                            "required": [
                              "name"
                            ],
                            "type": "object"
                          },
                          "target": {
                            "properties": {
                              "averageUtilization": {
                                "format": "int32",
                                "type": "integer"
                              },
                              "averageValue": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              },
                              "type": {
                                "type": "string"
                              },
                              "value": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              }
                            },
                            "required": [
                              "type"
                            ],
                            "type": "object"
                          }
                        },
                        "required": [
                          "metric",
                          "target"
                        ],
                        "type": "object"
                      },
                      "resource": {
                        "properties": {
                          "name": {
                            "type": "string"
                          },
                          "target": {
                            "properties": {
                              "averageUtilization": {
                                "format": "int32",
                                "type": "integer"
                              },
                              "averageValue": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              },
                              "type": {
                                "type": "string"
                              },
                              "value": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              }
                            },
                            "required": [
                              "type"
                            ],
                            "type": "object"
                          }
                        },
                        "required": [
                          "name",
                          "target"
                        ],
                        "type": "object"
                      },
                      "type": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "type": "object"
                  },
                  "type": "array"
                },
                "minReplicas": {
                  "description": "`minReplicas` is the lower limit for the number of replicas to which the autoscaler\ncan scale down. It defaults to 1 pod. minReplicas is allowed to be 0 if the\nalpha feature gate HPAScaleToZero is enabled and at least one Object or External\nmetric is configured. Scaling is active as long as at least one metric value is\navailable.",
                  "format": "int32",
                  "type": "integer"
                },
                "status": {
                  "default": "Disabled",
                  "description": "`status` describes the desired status regarding deploying an horizontal pod autoscaler.<br>\n- `Disabled` does not deploy an horizontal pod autoscaler.<br>\n- `Enabled` deploys an horizontal pod autoscaler.<br>",
                  "enum": [
                    "Disabled",
                    "Enabled"
                  ],
                  "type": "string"
                }
              },
              "type": "object"
            },
            "enable": {
              "description": "Enables the console plugin deployment.",
              "type": "boolean"
            },
            "imagePullPolicy": {
              "description": "`imagePullPolicy` is the Kubernetes pull policy for the image defined above.",
              "enum": [
                "IfNotPresent",
                "Always",
                "Never"
              ],
              "type": "string"
            },
            "logLevel": {
              "description": "`logLevel` for the web console backend.",
              "enum": [
                "trace",
                "debug",
                "info",
                "warn",
                "error",
                "fatal",
                "panic"
              ],
              "type": "string"
            },
            "portNaming": {
              "description": "`portNaming` defines the configuration of the port-to-service name translation.",
              "properties": {
                "enable": {
                  "description": "Enable the console plugin port-to-service name translation",
                  "type": "boolean"
                },
                "portNames": {
                  "additionalProperties": {
                    "type": "string"
                  },
                  "description": "`portNames` defines additional port names to use in the console,\nfor example, `portNames: {\"3100\": \"loki\"}`.",
                  "type": "object"
                }
              },
              "type": "object"
            },
            "quickFilters": {
              "description": "`quickFilters` configures quick filter presets for the web console.\nFilters for external traffic assume the subnet labels are configured to distinguish internal and external traffic (see `spec.processor.subnetLabels`).",
              "items": {
                "description": "`QuickFilter` defines preset configuration for Console's quick filters",
                "properties": {
                  "default": {
                    "description": "`default` defines whether this filter should be active by default or not",
                    "type": "boolean"
                  },
                  "filter": {
                    "additionalProperties": {
                      "type": "string"
                    },
                    "description": "`filter` is a set of keys and values to be set when this filter is selected. Each key can relate to a list of values using a coma-separated string,\nfor example, `filter: {\"src_namespace\": \"namespace1,namespace2\"}`.",
                    "type": "object"
                  },
                  "name": {
                    "description": "Name of the filter, that is displayed in the Console",
                    "type": "string"
                  }
                },
                "required": [
                  "filter",
                  "name"
                ],
                "type": "object"
              },
              "type": "array"
            },
            "replicas": {
              "description": "`replicas` defines the number of replicas (pods) to start.",
              "format": "int32",
              "minimum": 0,
              "type": "integer"
            },
            "resources": {
              "description": "`resources`, in terms of compute resources, required by this container.\nFor more information, see https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/.",
              "properties": {
                "claims": {
                  "description": "Claims lists the names of resources, defined in spec.resourceClaims,\nthat are used by this container.\n\nThis field depends on the\nDynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers.",
                  "items": {
                    "description": "ResourceClaim references one entry in PodSpec.ResourceClaims.",
                    "properties": {
                      "name": {
                        "description": "Name must match the name of one entry in pod.spec.resourceClaims of\nthe Pod where this field is used. It makes that resource available\ninside a container.",
                        "type": "string"
                      },
                      "request": {
                        "description": "Request is the name chosen for a request in the referenced claim.\nIf empty, everything from the claim is made available, otherwise\nonly the result of this request.",
                        "type": "string"
                      }
                    },
                    "required": [
                      "name"
                    ],
                    "type": "object"
                  },
                  "type": "array",
                  "x-kubernetes-list-map-keys": [
                    "name"
                  ],
                  "x-kubernetes-list-type": "map"
                },
                "limits": {
                  "additionalProperties": {
                    "anyOf": [
                      {
                        "type": "integer"
                      },
                      {
                        "type": "string"
                      }
                    ],
                    "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                    "x-kubernetes-int-or-string": true
                  },
                  "description": "Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
                  "type": "object"
                },
                "requests": {
                  "additionalProperties": {
                    "anyOf": [
                      {
                        "type": "integer"
                      },
                      {
                        "type": "string"
                      }
                    ],
                    "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                    "x-kubernetes-int-or-string": true
                  },
                  "description": "Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
                  "type": "object"
                }
              },
              "type": "object"
            },
            "standalone": {
              "description": "Deploy as a standalone console, instead of a plugin of the OpenShift Console.\nThis is not recommended, as it doesn't provide the same level of integration with OpenShift.\n[Unsupported (*)].",
              "type": "boolean"
            },
            "unmanagedReplicas": {
              "description": "If `unmanagedReplicas` is `true`, the operator will not reconcile `replicas`. This is useful when using a pod autoscaler.",
              "type": "boolean"
            }
          },
          "type": "object"
        },
        "deploymentModel": {
          "default": "Service",
          "description": "`deploymentModel` defines the desired type of deployment for flow processing. Possible values are:<br>\n- `Service` (default) to make the flow processor listen as a Kubernetes Service, backed by a scalable Deployment.<br>\n- `Kafka` to make flows sent to a Kafka pipeline before consumption by the processor.<br>\n- `Direct` to make the flow processor listen directly from the agents using the host network, backed by a DaemonSet. Only recommended on small clusters, below 15 nodes.<br>\nKafka can provide better scalability, resiliency, and high availability (for more details, see https://www.redhat.com/en/topics/integration/what-is-apache-kafka).<br>\n`Direct` is not recommended on large clusters as it is less memory efficient.",
          "enum": [
            "Service",
            "Direct",
            "Kafka"
          ],
          "type": "string"
        },
        "execution": {
          "description": "`execution` defines configuration related to the execution of the flow collection process.",
          "properties": {
            "mode": {
              "default": "Running",
              "description": "`mode` is the flow collection process execution desired mode: `Running` or `OnHold`.\nWhen `OnHold`, the operator deletes all managed services and workloads, with the exception\nof the static console plugin, and the operator itself.\nIt allows to use minimal cluster resources without losing configuration.",
              "enum": [
                "",
                "Running",
                "OnHold"
              ],
              "type": "string"
            }
          },
          "type": "object"
        },
        "exporters": {
          "description": "`exporters` defines additional optional exporters for custom consumption or storage.",
          "items": {
            "description": "`FlowCollectorExporter` defines an additional exporter to send enriched flows to.",
            "properties": {
              "ipfix": {
                "description": "IPFIX configuration, such as the IP address and port to send enriched IPFIX flows to.",
                "properties": {
                  "enterpriseID": {
                    "default": 2,
                    "description": "EnterpriseID, or Private Enterprise Number (PEN). To date, NetObserv does not own an assigned number,\nso it is left open for configuration. The PEN is needed to collect non standard data, such as Kubernetes names,\nRTT, etc.",
                    "type": "integer"
                  },
                  "targetHost": {
                    "default": "",
                    "description": "Address of the IPFIX external receiver.",
                    "type": "string"
                  },
                  "targetPort": {
                    "default": 4739,
                    "description": "Port for the IPFIX external receiver.",
                    "type": "integer"
                  },
                  "transport": {
                    "description": "Transport protocol (`TCP` or `UDP`) to be used for the IPFIX connection, defaults to `TCP`.",
                    "enum": [
                      "TCP",
                      "UDP"
                    ],
                    "type": "string"
                  }
                },
                "required": [
                  "enterpriseID",
                  "targetHost",
                  "targetPort"
                ],
                "type": "object"
              },
              "kafka": {
                "description": "Kafka configuration, such as the address and topic, to send enriched flows to.",
                "properties": {
                  "address": {
                    "description": "Address of the Kafka server",
                    "type": "string"
                  },
                  "compression": {
                    "description": "Compression codec to use when producing messages to Kafka.\nAccepted values are: `none` (default), `gzip`, `snappy`, `lz4`, `zstd`.",
                    "enum": [
                      "none",
                      "gzip",
                      "snappy",
                      "lz4",
                      "zstd"
                    ],
                    "type": "string"
                  },
                  "sasl": {
                    "description": "SASL authentication configuration.",
                    "properties": {
                      "clientIDReference": {
                        "description": "Reference to the secret or config map containing the client ID",
                        "properties": {
                          "file": {
                            "description": "File name within the config map or secret.",
                            "type": "string"
                          },
                          "name": {
                            "description": "Name of the config map or secret containing the file.",
                            "type": "string"
                          },
                          "namespace": {
                            "default": "",
                            "description": "Namespace of the config map or secret containing the file. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                            "type": "string"
                          },
                          "type": {
                            "description": "Type for the file reference: `configmap` or `secret`.",
                            "enum": [
                              "configmap",
                              "secret"
                            ],
                            "type": "string"
                          }
                        },
                        "type": "object"
                      },
                      "clientSecretReference": {
                        "description": "Reference to the secret or config map containing the client secret",
                        "properties": {
                          "file": {
                            "description": "File name within the config map or secret.",
                            "type": "string"
                          },
                          "name": {
                            "description": "Name of the config map or secret containing the file.",
                            "type": "string"
                          },
                          "namespace": {
                            "default": "",
                            "description": "Namespace of the config map or secret containing the file. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                            "type": "string"
                          },
                          "type": {
                            "description": "Type for the file reference: `configmap` or `secret`.",
                            "enum": [
                              "configmap",
                              "secret"
                            ],
                            "type": "string"
                          }
                        },
                        "type": "object"
                      },
                      "type": {
                        "default": "Disabled",
                        "description": "Type of SASL authentication to use, or `Disabled` if SASL is not used",
                        "enum": [
                          "Disabled",
                          "Plain",
                          "ScramSHA512"
                        ],
                        "type": "string"
                      }
                    },
                    "type": "object"
                  },
                  "tls": {
                    "description": "TLS and mTLS client configuration. When using TLS, verify that the address matches the Kafka port used for TLS, generally 9093.\nWe recommend the use of mTLS for higher security standards.\nWhen configuring TLS, the operator watches the certificate secret and copies it to both the netobserv and netobserv-privileged namespaces.\nIn order to do so, you must grant it permissions to the `netobserv-secret-watcher` and `netobserv-secret-creator` roles in the corresponding namespaces.\nRefer to the Kafka configuration documentation for more information.",
                    "properties": {
                      "caCert": {
                        "description": "`caCert` defines the reference of the certificate for the Certificate Authority.",
                        "properties": {
                          "certFile": {
                            "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                            "type": "string"
                          },
                          "certKey": {
                            "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                            "type": "string"
                          },
                          "name": {
                            "description": "Name of the config map or secret containing certificates.",
                            "type": "string"
                          },
                          "namespace": {
                            "default": "",
                            "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                            "type": "string"
                          },
                          "type": {
                            "description": "Type for the certificate reference: `configmap` or `secret`.",
                            "enum": [
                              "configmap",
                              "secret"
                            ],
                            "type": "string"
                          }
                        },
                        "type": "object"
                      },
                      "enable": {
                        "default": false,
                        "description": "Enable TLS",
                        "type": "boolean"
                      },
                      "insecureSkipVerify": {
                        "default": false,
                        "description": "`insecureSkipVerify` allows skipping client-side verification of the server certificate.\nIf set to `true`, the `caCert` field is ignored. For security, this should not be used other than for testing or demo.",
                        "type": "boolean"
                      },
                      "userCert": {
                        "description": "`userCert` defines the user certificate reference and is used for mTLS. When you use one-way TLS, you can ignore this property.",
                        "properties": {
                          "certFile": {
                            "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                            "type": "string"
                          },
                          "certKey": {
                            "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                            "type": "string"
                          },
                          "name": {
                            "description": "Name of the config map or secret containing certificates.",
                            "type": "string"
                          },
                          "namespace": {
                            "default": "",
                            "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                            "type": "string"
                          },
                          "type": {
                            "description": "Type for the certificate reference: `configmap` or `secret`.",
                            "enum": [
                              "configmap",
                              "secret"
                            ],
                            "type": "string"
                          }
                        },
                        "type": "object"
                      }
                    },
                    "type": "object"
                  },
                  "topic": {
                    "description": "Kafka topic to use. It must exist. NetObserv does not create it.",
                    "type": "string"
                  }
                },
                "required": [
                  "address",
                  "topic"
                ],
                "type": "object"
              },
              "openTelemetry": {
                "description": "OpenTelemetry configuration, such as the IP address and port to send enriched logs or metrics to.",
                "properties": {
                  "fieldsMapping": {
                    "description": "Custom fields mapping to an OpenTelemetry conformant format.\nBy default, NetObserv format proposal is used: https://github.com/rhobs/observability-data-model/blob/main/network-observability.md#format-proposal .\nAs there is currently no accepted standard for L3 or L4 enriched network logs, you can freely override it with your own.",
                    "items": {
                      "properties": {
                        "input": {
                          "type": "string"
                        },
                        "multiplier": {
                          "type": "integer"
                        },
                        "output": {
                          "type": "string"
                        }
                      },
                      "type": "object"
                    },
                    "type": "array"
                  },
                  "headers": {
                    "additionalProperties": {
                      "type": "string"
                    },
                    "description": "Headers to add to messages (optional)",
                    "type": "object"
                  },
                  "logs": {
                    "description": "OpenTelemetry configuration for logs.",
                    "properties": {
                      "enable": {
                        "default": true,
                        "description": "Set `enable` to `true` to send logs to an OpenTelemetry receiver.",
                        "type": "boolean"
                      }
                    },
                    "type": "object"
                  },
                  "metrics": {
                    "description": "OpenTelemetry configuration for metrics.",
                    "properties": {
                      "enable": {
                        "default": true,
                        "description": "Set `enable` to `true` to send metrics to an OpenTelemetry receiver.",
                        "type": "boolean"
                      },
                      "pushTimeInterval": {
                        "default": "20s",
                        "description": "Specify how often metrics are sent to a collector.",
                        "type": "string"
                      }
                    },
                    "type": "object"
                  },
                  "protocol": {
                    "description": "Protocol of the OpenTelemetry connection. The available options are `http` and `grpc`.",
                    "enum": [
                      "http",
                      "grpc"
                    ],
                    "type": "string"
                  },
                  "targetHost": {
                    "default": "",
                    "description": "Address of the OpenTelemetry receiver.",
                    "type": "string"
                  },
                  "targetPort": {
                    "default": 4317,
                    "description": "Port for the OpenTelemetry receiver.",
                    "type": "integer"
                  },
                  "tls": {
                    "description": "TLS client configuration.",
                    "properties": {
                      "caCert": {
                        "description": "`caCert` defines the reference of the certificate for the Certificate Authority.",
                        "properties": {
                          "certFile": {
                            "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                            "type": "string"
                          },
                          "certKey": {
                            "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                            "type": "string"
                          },
                          "name": {
                            "description": "Name of the config map or secret containing certificates.",
                            "type": "string"
                          },
                          "namespace": {
                            "default": "",
                            "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                            "type": "string"
                          },
                          "type": {
                            "description": "Type for the certificate reference: `configmap` or `secret`.",
                            "enum": [
                              "configmap",
                              "secret"
                            ],
                            "type": "string"
                          }
                        },
                        "type": "object"
                      },
                      "enable": {
                        "default": false,
                        "description": "Enable TLS",
                        "type": "boolean"
                      },
                      "insecureSkipVerify": {
                        "default": false,
                        "description": "`insecureSkipVerify` allows skipping client-side verification of the server certificate.\nIf set to `true`, the `caCert` field is ignored. For security, this should not be used other than for testing or demo.",
                        "type": "boolean"
                      },
                      "userCert": {
                        "description": "`userCert` defines the user certificate reference and is used for mTLS. When you use one-way TLS, you can ignore this property.",
                        "properties": {
                          "certFile": {
                            "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                            "type": "string"
                          },
                          "certKey": {
                            "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                            "type": "string"
                          },
                          "name": {
                            "description": "Name of the config map or secret containing certificates.",
                            "type": "string"
                          },
                          "namespace": {
                            "default": "",
                            "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                            "type": "string"
                          },
                          "type": {
                            "description": "Type for the certificate reference: `configmap` or `secret`.",
                            "enum": [
                              "configmap",
                              "secret"
                            ],
                            "type": "string"
                          }
                        },
                        "type": "object"
                      }
                    },
                    "type": "object"
                  }
                },
                "required": [
                  "targetHost",
                  "targetPort"
                ],
                "type": "object"
              },
              "type": {
                "description": "`type` selects the type of exporters. The available options are `Kafka`, `IPFIX`, and `OpenTelemetry`.",
                "enum": [
                  "Kafka",
                  "IPFIX",
                  "OpenTelemetry"
                ],
                "type": "string"
              }
            },
            "required": [
              "type"
            ],
            "type": "object"
          },
          "type": "array"
        },
        "kafka": {
          "description": "Kafka configuration, allowing to use Kafka as a broker as part of the flow collection pipeline. Available when the `spec.deploymentModel` is `Kafka`.",
          "properties": {
            "address": {
              "description": "Address of the Kafka server",
              "type": "string"
            },
            "compression": {
              "description": "Compression codec to use when producing messages to Kafka.\nAccepted values are: `none` (default), `gzip`, `snappy`, `lz4`, `zstd`.",
              "enum": [
                "none",
                "gzip",
                "snappy",
                "lz4",
                "zstd"
              ],
              "type": "string"
            },
            "sasl": {
              "description": "SASL authentication configuration.",
              "properties": {
                "clientIDReference": {
                  "description": "Reference to the secret or config map containing the client ID",
                  "properties": {
                    "file": {
                      "description": "File name within the config map or secret.",
                      "type": "string"
                    },
                    "name": {
                      "description": "Name of the config map or secret containing the file.",
                      "type": "string"
                    },
                    "namespace": {
                      "default": "",
                      "description": "Namespace of the config map or secret containing the file. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                      "type": "string"
                    },
                    "type": {
                      "description": "Type for the file reference: `configmap` or `secret`.",
                      "enum": [
                        "configmap",
                        "secret"
                      ],
                      "type": "string"
                    }
                  },
                  "type": "object"
                },
                "clientSecretReference": {
                  "description": "Reference to the secret or config map containing the client secret",
                  "properties": {
                    "file": {
                      "description": "File name within the config map or secret.",
                      "type": "string"
                    },
                    "name": {
                      "description": "Name of the config map or secret containing the file.",
                      "type": "string"
                    },
                    "namespace": {
                      "default": "",
                      "description": "Namespace of the config map or secret containing the file. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                      "type": "string"
                    },
                    "type": {
                      "description": "Type for the file reference: `configmap` or `secret`.",
                      "enum": [
                        "configmap",
                        "secret"
                      ],
                      "type": "string"
                    }
                  },
                  "type": "object"
                },
                "type": {
                  "default": "Disabled",
                  "description": "Type of SASL authentication to use, or `Disabled` if SASL is not used",
                  "enum": [
                    "Disabled",
                    "Plain",
                    "ScramSHA512"
                  ],
                  "type": "string"
                }
              },
              "type": "object"
            },
            "tls": {
              "description": "TLS and mTLS client configuration. When using TLS, verify that the address matches the Kafka port used for TLS, generally 9093.\nWe recommend the use of mTLS for higher security standards.\nWhen configuring TLS, the operator watches the certificate secret and copies it to both the netobserv and netobserv-privileged namespaces.\nIn order to do so, you must grant it permissions to the `netobserv-secret-watcher` and `netobserv-secret-creator` roles in the corresponding namespaces.\nRefer to the Kafka configuration documentation for more information.",
              "properties": {
                "caCert": {
                  "description": "`caCert` defines the reference of the certificate for the Certificate Authority.",
                  "properties": {
                    "certFile": {
                      "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                      "type": "string"
                    },
                    "certKey": {
                      "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                      "type": "string"
                    },
                    "name": {
                      "description": "Name of the config map or secret containing certificates.",
                      "type": "string"
                    },
                    "namespace": {
                      "default": "",
                      "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                      "type": "string"
                    },
                    "type": {
                      "description": "Type for the certificate reference: `configmap` or `secret`.",
                      "enum": [
                        "configmap",
                        "secret"
                      ],
                      "type": "string"
                    }
                  },
                  "type": "object"
                },
                "enable": {
                  "default": false,
                  "description": "Enable TLS",
                  "type": "boolean"
                },
                "insecureSkipVerify": {
                  "default": false,
                  "description": "`insecureSkipVerify` allows skipping client-side verification of the server certificate.\nIf set to `true`, the `caCert` field is ignored. For security, this should not be used other than for testing or demo.",
                  "type": "boolean"
                },
                "userCert": {
                  "description": "`userCert` defines the user certificate reference and is used for mTLS. When you use one-way TLS, you can ignore this property.",
                  "properties": {
                    "certFile": {
                      "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                      "type": "string"
                    },
                    "certKey": {
                      "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                      "type": "string"
                    },
                    "name": {
                      "description": "Name of the config map or secret containing certificates.",
                      "type": "string"
                    },
                    "namespace": {
                      "default": "",
                      "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                      "type": "string"
                    },
                    "type": {
                      "description": "Type for the certificate reference: `configmap` or `secret`.",
                      "enum": [
                        "configmap",
                        "secret"
                      ],
                      "type": "string"
                    }
                  },
                  "type": "object"
                }
              },
              "type": "object"
            },
            "topic": {
              "description": "Kafka topic to use. It must exist. NetObserv does not create it.",
              "type": "string"
            }
          },
          "required": [
            "address",
            "topic"
          ],
          "type": "object"
        },
        "loki": {
          "description": "`loki`, the flow store, client settings.",
          "properties": {
            "advanced": {
              "description": "`advanced` allows setting some aspects of the internal configuration of the Loki clients.\nThis section is aimed mostly for debugging and fine-grained performance optimizations.",
              "properties": {
                "excludeLabels": {
                  "description": "`excludeLabels` is a list of fields to be excluded from the list of Loki labels.",
                  "items": {
                    "type": "string"
                  },
                  "type": "array"
                },
                "staticLabels": {
                  "additionalProperties": {
                    "type": "string"
                  },
                  "default": {
                    "app": "netobserv-flowcollector"
                  },
                  "description": "`staticLabels` is a map of common labels to set on each flow in Loki storage.",
                  "type": "object"
                },
                "writeMaxBackoff": {
                  "default": "5s",
                  "description": "`writeMaxBackoff` is the maximum backoff time for Loki client connection between retries.",
                  "type": "string"
                },
                "writeMaxRetries": {
                  "default": 2,
                  "description": "`writeMaxRetries` is the maximum number of retries for Loki client connections.",
                  "format": "int32",
                  "minimum": 0,
                  "type": "integer"
                },
                "writeMinBackoff": {
                  "default": "1s",
                  "description": "`writeMinBackoff` is the initial backoff time for Loki client connection between retries.",
                  "type": "string"
                }
              },
              "type": "object"
            },
            "enable": {
              "description": "Set `enable` to `true` to store flows in Loki, or `false` to not use Loki.\nThe web console can use either Loki or Prometheus as a data source for metrics (see also `spec.prometheus.querier`), or both.\nNot all queries are transposable from Loki to Prometheus. Hence, if Loki is disabled, some features of the plugin are disabled as well,\nsuch as getting per-pod information or viewing raw flows.\nIf both Prometheus and Loki are enabled, Prometheus takes precedence and Loki is used as a fallback for queries that Prometheus cannot handle.\nIf they are both disabled, the web console is not deployed.",
              "type": "boolean"
            },
            "lokiStack": {
              "description": "Loki configuration for `LokiStack` mode. This is useful for an easy Loki Operator configuration.\nIt is ignored for other modes.",
              "properties": {
                "name": {
                  "description": "Name of an existing LokiStack resource to use.",
                  "type": "string"
                },
                "namespace": {
                  "description": "Namespace where this `LokiStack` resource is located. If omitted, it is assumed to be the same as `spec.namespace`.\nWhen configuring a different namespace, the operator watches certificate secret and copies it to the netobserv main namespaces.\nIn order to do so, you must grant it permissions to the `netobserv-secret-watcher` and `netobserv-secret-creator` roles in the corresponding namespaces.\nRefer to the Loki configuration documentation for more information.",
                  "type": "string"
                }
              },
              "type": "object"
            },
            "manual": {
              "description": "Loki configuration for `Manual` mode. This is the most flexible configuration.\nIt is ignored for other modes.",
              "properties": {
                "authToken": {
                  "description": "`authToken` describes the way to get a token to authenticate to Loki.<br>\n- `Disabled` does not send any token with the request.<br>\n- `Forward` forwards the user token for authorization.<br>\n- `Host` (deprecated) - uses the local pod service account to authenticate to Loki.<br>\nWhen using the Loki Operator, this must be set to `Forward`.",
                  "enum": [
                    "Disabled",
                    "Host",
                    "Forward"
                  ],
                  "type": "string"
                },
                "ingesterUrl": {
                  "description": "`ingesterUrl` is the address of an existing Loki ingester service to push the flows to. When using the Loki Operator,\nset it to the Loki gateway service with the `network` tenant set in path, for example\nhttps://loki-gateway-http.netobserv.svc:8080/api/logs/v1/network.",
                  "type": "string"
                },
                "querierUrl": {
                  "description": "`querierUrl` specifies the address of the Loki querier service.\nWhen using the Loki Operator, set it to the Loki gateway service with the `network` tenant set in path, for example\nhttps://loki-gateway-http.netobserv.svc:8080/api/logs/v1/network.",
                  "type": "string"
                },
                "statusTls": {
                  "description": "TLS client configuration for Loki status URL.",
                  "properties": {
                    "caCert": {
                      "description": "`caCert` defines the reference of the certificate for the Certificate Authority.",
                      "properties": {
                        "certFile": {
                          "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                          "type": "string"
                        },
                        "certKey": {
                          "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                          "type": "string"
                        },
                        "name": {
                          "description": "Name of the config map or secret containing certificates.",
                          "type": "string"
                        },
                        "namespace": {
                          "default": "",
                          "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                          "type": "string"
                        },
                        "type": {
                          "description": "Type for the certificate reference: `configmap` or `secret`.",
                          "enum": [
                            "configmap",
                            "secret"
                          ],
                          "type": "string"
                        }
                      },
                      "type": "object"
                    },
                    "enable": {
                      "default": false,
                      "description": "Enable TLS",
                      "type": "boolean"
                    },
                    "insecureSkipVerify": {
                      "default": false,
                      "description": "`insecureSkipVerify` allows skipping client-side verification of the server certificate.\nIf set to `true`, the `caCert` field is ignored. For security, this should not be used other than for testing or demo.",
                      "type": "boolean"
                    },
                    "userCert": {
                      "description": "`userCert` defines the user certificate reference and is used for mTLS. When you use one-way TLS, you can ignore this property.",
                      "properties": {
                        "certFile": {
                          "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                          "type": "string"
                        },
                        "certKey": {
                          "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                          "type": "string"
                        },
                        "name": {
                          "description": "Name of the config map or secret containing certificates.",
                          "type": "string"
                        },
                        "namespace": {
                          "default": "",
                          "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                          "type": "string"
                        },
                        "type": {
                          "description": "Type for the certificate reference: `configmap` or `secret`.",
                          "enum": [
                            "configmap",
                            "secret"
                          ],
                          "type": "string"
                        }
                      },
                      "type": "object"
                    }
                  },
                  "type": "object"
                },
                "statusUrl": {
                  "description": "`statusUrl` specifies the address of the Loki `/ready`, `/metrics` and `/config` endpoints, in case it is different from the\nLoki querier URL. If empty, the `querierUrl` value is used.\nThis is useful to show error messages and some context in the frontend.\nWhen using the Loki Operator, set it to the Loki HTTP query frontend service, for example\nhttps://loki-query-frontend-http.netobserv.svc:3100/.\n`statusTLS` configuration is used when `statusUrl` is set.",
                  "type": "string"
                },
                "tenantID": {
                  "description": "`tenantID` is the Loki `X-Scope-OrgID` that identifies the tenant for each request.\nWhen using the Loki Operator, set it to `network`, which corresponds to a special tenant mode.",
                  "type": "string"
                },
                "tls": {
                  "description": "TLS client configuration for Loki URL.",
                  "properties": {
                    "caCert": {
                      "description": "`caCert` defines the reference of the certificate for the Certificate Authority.",
                      "properties": {
                        "certFile": {
                          "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                          "type": "string"
                        },
                        "certKey": {
                          "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                          "type": "string"
                        },
                        "name": {
                          "description": "Name of the config map or secret containing certificates.",
                          "type": "string"
                        },
                        "namespace": {
                          "default": "",
                          "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                          "type": "string"
                        },
                        "type": {
                          "description": "Type for the certificate reference: `configmap` or `secret`.",
                          "enum": [
                            "configmap",
                            "secret"
                          ],
                          "type": "string"
                        }
                      },
                      "type": "object"
                    },
                    "enable": {
                      "default": false,
                      "description": "Enable TLS",
                      "type": "boolean"
                    },
                    "insecureSkipVerify": {
                      "default": false,
                      "description": "`insecureSkipVerify` allows skipping client-side verification of the server certificate.\nIf set to `true`, the `caCert` field is ignored. For security, this should not be used other than for testing or demo.",
                      "type": "boolean"
                    },
                    "userCert": {
                      "description": "`userCert` defines the user certificate reference and is used for mTLS. When you use one-way TLS, you can ignore this property.",
                      "properties": {
                        "certFile": {
                          "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                          "type": "string"
                        },
                        "certKey": {
                          "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                          "type": "string"
                        },
                        "name": {
                          "description": "Name of the config map or secret containing certificates.",
                          "type": "string"
                        },
                        "namespace": {
                          "default": "",
                          "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                          "type": "string"
                        },
                        "type": {
                          "description": "Type for the certificate reference: `configmap` or `secret`.",
                          "enum": [
                            "configmap",
                            "secret"
                          ],
                          "type": "string"
                        }
                      },
                      "type": "object"
                    }
                  },
                  "type": "object"
                }
              },
              "type": "object"
            },
            "microservices": {
              "description": "Loki configuration for `Microservices` mode.\nUse this option when Loki is installed using the microservices deployment mode (https://grafana.com/docs/loki/latest/fundamentals/architecture/deployment-modes/#microservices-mode).\nIt is ignored for other modes.",
              "properties": {
                "ingesterUrl": {
                  "description": "`ingesterUrl` is the address of an existing Loki ingester service to push the flows to.",
                  "type": "string"
                },
                "querierUrl": {
                  "description": "`querierURL` specifies the address of the Loki querier service.",
                  "type": "string"
                },
                "tenantID": {
                  "description": "`tenantID` is the Loki `X-Scope-OrgID` header that identifies the tenant for each request.",
                  "type": "string"
                },
                "tls": {
                  "description": "TLS client configuration for Loki URL.",
                  "properties": {
                    "caCert": {
                      "description": "`caCert` defines the reference of the certificate for the Certificate Authority.",
                      "properties": {
                        "certFile": {
                          "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                          "type": "string"
                        },
                        "certKey": {
                          "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                          "type": "string"
                        },
                        "name": {
                          "description": "Name of the config map or secret containing certificates.",
                          "type": "string"
                        },
                        "namespace": {
                          "default": "",
                          "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                          "type": "string"
                        },
                        "type": {
                          "description": "Type for the certificate reference: `configmap` or `secret`.",
                          "enum": [
                            "configmap",
                            "secret"
                          ],
                          "type": "string"
                        }
                      },
                      "type": "object"
                    },
                    "enable": {
                      "default": false,
                      "description": "Enable TLS",
                      "type": "boolean"
                    },
                    "insecureSkipVerify": {
                      "default": false,
                      "description": "`insecureSkipVerify` allows skipping client-side verification of the server certificate.\nIf set to `true`, the `caCert` field is ignored. For security, this should not be used other than for testing or demo.",
                      "type": "boolean"
                    },
                    "userCert": {
                      "description": "`userCert` defines the user certificate reference and is used for mTLS. When you use one-way TLS, you can ignore this property.",
                      "properties": {
                        "certFile": {
                          "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                          "type": "string"
                        },
                        "certKey": {
                          "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                          "type": "string"
                        },
                        "name": {
                          "description": "Name of the config map or secret containing certificates.",
                          "type": "string"
                        },
                        "namespace": {
                          "default": "",
                          "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                          "type": "string"
                        },
                        "type": {
                          "description": "Type for the certificate reference: `configmap` or `secret`.",
                          "enum": [
                            "configmap",
                            "secret"
                          ],
                          "type": "string"
                        }
                      },
                      "type": "object"
                    }
                  },
                  "type": "object"
                }
              },
              "type": "object"
            },
            "mode": {
              "description": "`mode` must be set according to the installation mode of Loki:<br>\n- Use `LokiStack` when Loki is managed using the Loki Operator.<br>\n- Use `Monolithic` when Loki is installed as a monolithic workload.<br>\n- Use `Microservices` when Loki is installed as microservices, but without Loki Operator.<br>\n- Use `Manual` if none of the options above match your setup.<br>",
              "enum": [
                "Manual",
                "LokiStack",
                "Monolithic",
                "Microservices"
              ],
              "type": "string"
            },
            "monolithic": {
              "description": "Loki configuration for `Monolithic` mode.\nUse this option when Loki is installed using the monolithic deployment mode (https://grafana.com/docs/loki/latest/fundamentals/architecture/deployment-modes/#monolithic-mode).\nIt is ignored for other modes.",
              "properties": {
                "installDemoLoki": {
                  "description": "Set `installDemoLoki` to `true` to automatically create Loki deployment, service and storage.\nThis is meant for development and demo use only, and not recommended in production.\n[Unsupported (*)].",
                  "type": "boolean"
                },
                "tenantID": {
                  "description": "`tenantID` is the Loki `X-Scope-OrgID` header that identifies the tenant for each request.",
                  "type": "string"
                },
                "tls": {
                  "description": "TLS client configuration for Loki URL.",
                  "properties": {
                    "caCert": {
                      "description": "`caCert` defines the reference of the certificate for the Certificate Authority.",
                      "properties": {
                        "certFile": {
                          "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                          "type": "string"
                        },
                        "certKey": {
                          "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                          "type": "string"
                        },
                        "name": {
                          "description": "Name of the config map or secret containing certificates.",
                          "type": "string"
                        },
                        "namespace": {
                          "default": "",
                          "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                          "type": "string"
                        },
                        "type": {
                          "description": "Type for the certificate reference: `configmap` or `secret`.",
                          "enum": [
                            "configmap",
                            "secret"
                          ],
                          "type": "string"
                        }
                      },
                      "type": "object"
                    },
                    "enable": {
                      "default": false,
                      "description": "Enable TLS",
                      "type": "boolean"
                    },
                    "insecureSkipVerify": {
                      "default": false,
                      "description": "`insecureSkipVerify` allows skipping client-side verification of the server certificate.\nIf set to `true`, the `caCert` field is ignored. For security, this should not be used other than for testing or demo.",
                      "type": "boolean"
                    },
                    "userCert": {
                      "description": "`userCert` defines the user certificate reference and is used for mTLS. When you use one-way TLS, you can ignore this property.",
                      "properties": {
                        "certFile": {
                          "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                          "type": "string"
                        },
                        "certKey": {
                          "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                          "type": "string"
                        },
                        "name": {
                          "description": "Name of the config map or secret containing certificates.",
                          "type": "string"
                        },
                        "namespace": {
                          "default": "",
                          "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                          "type": "string"
                        },
                        "type": {
                          "description": "Type for the certificate reference: `configmap` or `secret`.",
                          "enum": [
                            "configmap",
                            "secret"
                          ],
                          "type": "string"
                        }
                      },
                      "type": "object"
                    }
                  },
                  "type": "object"
                },
                "url": {
                  "description": "`url` is the unique address of an existing Loki service that points to both the ingester and the querier.",
                  "type": "string"
                }
              },
              "type": "object"
            },
            "readTimeout": {
              "description": "`readTimeout` is the maximum console plugin loki query total time limit.\nA timeout of zero means no timeout.",
              "type": "string"
            },
            "writeBatchSize": {
              "description": "`writeBatchSize` is the maximum batch size (in bytes) of Loki logs to accumulate before sending. Default: 10MB.",
              "format": "int64",
              "minimum": 1,
              "type": "integer"
            },
            "writeBatchWait": {
              "description": "`writeBatchWait` is the maximum time to wait before sending a Loki batch.",
              "type": "string"
            },
            "writeTimeout": {
              "description": "`writeTimeout` is the maximum Loki time connection / request limit.\nA timeout of zero means no timeout.",
              "type": "string"
            }
          },
          "type": "object"
        },
        "namespace": {
          "description": "Namespace where NetObserv pods are deployed.",
          "type": "string",
          "x-kubernetes-validations": [
            {
              "message": "Namespace is immutable. If you need to change it, delete and recreate the resource.",
              "rule": "self == oldSelf"
            }
          ]
        },
        "networkPolicy": {
          "description": "`networkPolicy` defines network policy settings for NetObserv components isolation.",
          "properties": {
            "additionalNamespaces": {
              "description": "`additionalNamespaces` contains additional namespaces allowed to connect to the NetObserv namespace.\nIt provides flexibility in the network policy configuration, but if you need a more specific\nconfiguration, you can disable it and install your own instead.",
              "items": {
                "type": "string"
              },
              "type": "array"
            },
            "enable": {
              "description": "Deploys network policies on the namespaces used by NetObserv operands (main and privileged).\nThese network policies better isolate the NetObserv components to prevent undesired connections from and to them.\nBecause it cannot be tested with all CNIs, this option is only enabled by default when NetObserv runs in a known\nsupported environment, and it is disabled by default otherwise.\nWhen disabled, it is highly recommended to create network policies manually, to prevent undesired accesses.\nThis setting is for operands only, and does not control the Operator network policy, which is covered by the `OPERATOR_NETWORK_POLICY`\nenvironment variable.\nIf the operator and the operands are deployed in the same namespace, this setting is ignored, and only `OPERATOR_NETWORK_POLICY` controls\nwhether or not any policy is installed.\nMore information: https://github.com/netobserv/netobserv-operator/blob/main/docs/NetworkPolicy.md.",
              "type": "boolean"
            }
          },
          "type": "object"
        },
        "processor": {
          "description": "`processor` defines the settings of the component that receives the flows from the agent,\nenriches them, generates metrics, and forwards them to the Loki persistence layer and/or any available exporter.",
          "properties": {
            "addZone": {
              "description": "`addZone` allows availability zone awareness by labeling flows with their source and destination zones.\nThis feature requires the \"topology.kubernetes.io/zone\" label to be set on nodes.",
              "type": "boolean"
            },
            "advanced": {
              "description": "`advanced` allows setting some aspects of the internal configuration of the flow processor.\nThis section is aimed mostly for debugging and fine-grained performance optimizations,\nsuch as `GOGC` and `GOMAXPROCS` environment variables. Set these values at your own risk.",
              "properties": {
                "conversationEndTimeout": {
                  "default": "10s",
                  "description": "`conversationEndTimeout` is the time to wait after a network flow is received, to consider the conversation ended.\nThis delay is ignored when a FIN packet is collected for TCP flows (see `conversationTerminatingTimeout` instead).",
                  "type": "string"
                },
                "conversationHeartbeatInterval": {
                  "default": "30s",
                  "description": "`conversationHeartbeatInterval` is the time to wait between \"tick\" events of a conversation.",
                  "type": "string"
                },
                "conversationTerminatingTimeout": {
                  "default": "5s",
                  "description": "`conversationTerminatingTimeout` is the time to wait from detected FIN flag to end a conversation. Only relevant for TCP flows.",
                  "type": "string"
                },
                "dropUnusedFields": {
                  "default": true,
                  "description": "`dropUnusedFields`.\n\nDeprecated: this setting is not used anymore.",
                  "type": "boolean"
                },
                "enableKubeProbes": {
                  "default": true,
                  "description": "`enableKubeProbes` is a flag to enable or disable Kubernetes liveness and readiness probes.",
                  "type": "boolean"
                },
                "env": {
                  "additionalProperties": {
                    "type": "string"
                  },
                  "description": "`env` allows passing custom environment variables to underlying components. Useful for passing\nsome very concrete performance-tuning options, such as `GOGC` and `GOMAXPROCS`, that should not be\npublicly exposed as part of the FlowCollector descriptor, as they are only useful\nin edge debug or support scenarios.",
                  "type": "object"
                },
                "healthPort": {
                  "default": 8080,
                  "description": "`healthPort` is a collector HTTP port in the Pod that exposes the health check API.",
                  "format": "int32",
                  "maximum": 65535,
                  "minimum": 1,
                  "type": "integer"
                },
                "port": {
                  "default": 2055,
                  "description": "Port of the flow collector (host port).\nBy convention, some values are forbidden. It must be greater than 1024 and different from\n4500, 4789 and 6081.",
                  "format": "int32",
                  "maximum": 65535,
                  "minimum": 1025,
                  "type": "integer"
                },
                "profilePort": {
                  "description": "`profilePort` allows setting up a Go pprof profiler listening to this port.\nThis is for debugging purpose only. This port should not be exposed, you can\naccess it through local port-forwarding.",
                  "format": "int32",
                  "maximum": 65535,
                  "minimum": 0,
                  "type": "integer"
                },
                "scheduling": {
                  "description": "`scheduling` controls how the pods are scheduled on nodes.",
                  "properties": {
                    "affinity": {
                      "description": "If specified, the pod's scheduling constraints. For documentation, refer to https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/pod-v1/#scheduling.",
                      "properties": {
                        "nodeAffinity": {
                          "description": "Describes node affinity scheduling rules for the pod.",
                          "properties": {
                            "preferredDuringSchedulingIgnoredDuringExecution": {
                              "description": "The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n\"weight\" to the sum if the node matches the corresponding matchExpressions; the\nnode(s) with the highest sum are the most preferred.",
                              "items": {
                                "description": "An empty preferred scheduling term matches all objects with implicit weight 0\n(i.e. it's a no-op). A null preferred scheduling term matches no objects (i.e. is also a no-op).",
                                "properties": {
                                  "preference": {
                                    "description": "A node selector term, associated with the corresponding weight.",
                                    "properties": {
                                      "matchExpressions": {
                                        "description": "A list of node selector requirements by node's labels.",
                                        "items": {
                                          "description": "A node selector requirement is a selector that contains values, a key, and an operator\nthat relates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "The label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "matchFields": {
                                        "description": "A list of node selector requirements by node's fields.",
                                        "items": {
                                          "description": "A node selector requirement is a selector that contains values, a key, and an operator\nthat relates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "The label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      }
                                    },
                                    "type": "object",
                                    "x-kubernetes-map-type": "atomic"
                                  },
                                  "weight": {
                                    "description": "Weight associated with matching the corresponding nodeSelectorTerm, in the range 1-100.",
                                    "format": "int32",
                                    "type": "integer"
                                  }
                                },
                                "required": [
                                  "preference",
                                  "weight"
                                ],
                                "type": "object"
                              },
                              "type": "array",
                              "x-kubernetes-list-type": "atomic"
                            },
                            "requiredDuringSchedulingIgnoredDuringExecution": {
                              "description": "If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to an update), the system\nmay or may not try to eventually evict the pod from its node.",
                              "properties": {
                                "nodeSelectorTerms": {
                                  "description": "Required. A list of node selector terms. The terms are ORed.",
                                  "items": {
                                    "description": "A null or empty node selector term matches no objects. The requirements of\nthem are ANDed.\nThe TopologySelectorTerm type implements a subset of the NodeSelectorTerm.",
                                    "properties": {
                                      "matchExpressions": {
                                        "description": "A list of node selector requirements by node's labels.",
                                        "items": {
                                          "description": "A node selector requirement is a selector that contains values, a key, and an operator\nthat relates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "The label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "matchFields": {
                                        "description": "A list of node selector requirements by node's fields.",
                                        "items": {
                                          "description": "A node selector requirement is a selector that contains values, a key, and an operator\nthat relates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "The label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      }
                                    },
                                    "type": "object",
                                    "x-kubernetes-map-type": "atomic"
                                  },
                                  "type": "array",
                                  "x-kubernetes-list-type": "atomic"
                                }
                              },
                              "required": [
                                "nodeSelectorTerms"
                              ],
                              "type": "object",
                              "x-kubernetes-map-type": "atomic"
                            }
                          },
                          "type": "object"
                        },
                        "podAffinity": {
                          "description": "Describes pod affinity scheduling rules (e.g. co-locate this pod in the same node, zone, etc. as some other pod(s)).",
                          "properties": {
                            "preferredDuringSchedulingIgnoredDuringExecution": {
                              "description": "The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n\"weight\" to the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.",
                              "items": {
                                "description": "The weights of all of the matched WeightedPodAffinityTerm fields are added per-node to find the most preferred node(s)",
                                "properties": {
                                  "podAffinityTerm": {
                                    "description": "Required. A pod affinity term, associated with the corresponding weight.",
                                    "properties": {
                                      "labelSelector": {
                                        "description": "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                            "items": {
                                              "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "key is the label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchLabels": {
                                            "additionalProperties": {
                                              "type": "string"
                                            },
                                            "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                            "type": "object"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "matchLabelKeys": {
                                        "description": "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "mismatchLabelKeys": {
                                        "description": "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "namespaceSelector": {
                                        "description": "A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means \"this pod's namespace\".\nAn empty selector ({}) matches all namespaces.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                            "items": {
                                              "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "key is the label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchLabels": {
                                            "additionalProperties": {
                                              "type": "string"
                                            },
                                            "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                            "type": "object"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "namespaces": {
                                        "description": "namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means \"this pod's namespace\".",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "topologyKey": {
                                        "description": "This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.",
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "topologyKey"
                                    ],
                                    "type": "object"
                                  },
                                  "weight": {
                                    "description": "weight associated with matching the corresponding podAffinityTerm,\nin the range 1-100.",
                                    "format": "int32",
                                    "type": "integer"
                                  }
                                },
                                "required": [
                                  "podAffinityTerm",
                                  "weight"
                                ],
                                "type": "object"
                              },
                              "type": "array",
                              "x-kubernetes-list-type": "atomic"
                            },
                            "requiredDuringSchedulingIgnoredDuringExecution": {
                              "description": "If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.",
                              "items": {
                                "description": "Defines a set of pods (namely those matching the labelSelector\nrelative to the given namespace(s)) that this pod should be\nco-located (affinity) or not co-located (anti-affinity) with,\nwhere co-located is defined as running on a node whose value of\nthe label with key <topologyKey> matches that of any node on which\na pod of the set of pods is running",
                                "properties": {
                                  "labelSelector": {
                                    "description": "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.",
                                    "properties": {
                                      "matchExpressions": {
                                        "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                        "items": {
                                          "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "key is the label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "matchLabels": {
                                        "additionalProperties": {
                                          "type": "string"
                                        },
                                        "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                        "type": "object"
                                      }
                                    },
                                    "type": "object",
                                    "x-kubernetes-map-type": "atomic"
                                  },
                                  "matchLabelKeys": {
                                    "description": "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.",
                                    "items": {
                                      "type": "string"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "mismatchLabelKeys": {
                                    "description": "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.",
                                    "items": {
                                      "type": "string"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "namespaceSelector": {
                                    "description": "A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means \"this pod's namespace\".\nAn empty selector ({}) matches all namespaces.",
                                    "properties": {
                                      "matchExpressions": {
                                        "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                        "items": {
                                          "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "key is the label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "matchLabels": {
                                        "additionalProperties": {
                                          "type": "string"
                                        },
                                        "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                        "type": "object"
                                      }
                                    },
                                    "type": "object",
                                    "x-kubernetes-map-type": "atomic"
                                  },
                                  "namespaces": {
                                    "description": "namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means \"this pod's namespace\".",
                                    "items": {
                                      "type": "string"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "topologyKey": {
                                    "description": "This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.",
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "topologyKey"
                                ],
                                "type": "object"
                              },
                              "type": "array",
                              "x-kubernetes-list-type": "atomic"
                            }
                          },
                          "type": "object"
                        },
                        "podAntiAffinity": {
                          "description": "Describes pod anti-affinity scheduling rules (e.g. avoid putting this pod in the same node, zone, etc. as some other pod(s)).",
                          "properties": {
                            "preferredDuringSchedulingIgnoredDuringExecution": {
                              "description": "The scheduler will prefer to schedule pods to nodes that satisfy\nthe anti-affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling anti-affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and subtracting\n\"weight\" from the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.",
                              "items": {
                                "description": "The weights of all of the matched WeightedPodAffinityTerm fields are added per-node to find the most preferred node(s)",
                                "properties": {
                                  "podAffinityTerm": {
                                    "description": "Required. A pod affinity term, associated with the corresponding weight.",
                                    "properties": {
                                      "labelSelector": {
                                        "description": "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                            "items": {
                                              "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "key is the label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchLabels": {
                                            "additionalProperties": {
                                              "type": "string"
                                            },
                                            "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                            "type": "object"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "matchLabelKeys": {
                                        "description": "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "mismatchLabelKeys": {
                                        "description": "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "namespaceSelector": {
                                        "description": "A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means \"this pod's namespace\".\nAn empty selector ({}) matches all namespaces.",
                                        "properties": {
                                          "matchExpressions": {
                                            "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                            "items": {
                                              "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                              "properties": {
                                                "key": {
                                                  "description": "key is the label key that the selector applies to.",
                                                  "type": "string"
                                                },
                                                "operator": {
                                                  "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                                  "type": "string"
                                                },
                                                "values": {
                                                  "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                                  "items": {
                                                    "type": "string"
                                                  },
                                                  "type": "array",
                                                  "x-kubernetes-list-type": "atomic"
                                                }
                                              },
                                              "required": [
                                                "key",
                                                "operator"
                                              ],
                                              "type": "object"
                                            },
                                            "type": "array",
                                            "x-kubernetes-list-type": "atomic"
                                          },
                                          "matchLabels": {
                                            "additionalProperties": {
                                              "type": "string"
                                            },
                                            "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                            "type": "object"
                                          }
                                        },
                                        "type": "object",
                                        "x-kubernetes-map-type": "atomic"
                                      },
                                      "namespaces": {
                                        "description": "namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means \"this pod's namespace\".",
                                        "items": {
                                          "type": "string"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "topologyKey": {
                                        "description": "This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.",
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "topologyKey"
                                    ],
                                    "type": "object"
                                  },
                                  "weight": {
                                    "description": "weight associated with matching the corresponding podAffinityTerm,\nin the range 1-100.",
                                    "format": "int32",
                                    "type": "integer"
                                  }
                                },
                                "required": [
                                  "podAffinityTerm",
                                  "weight"
                                ],
                                "type": "object"
                              },
                              "type": "array",
                              "x-kubernetes-list-type": "atomic"
                            },
                            "requiredDuringSchedulingIgnoredDuringExecution": {
                              "description": "If the anti-affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the anti-affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.",
                              "items": {
                                "description": "Defines a set of pods (namely those matching the labelSelector\nrelative to the given namespace(s)) that this pod should be\nco-located (affinity) or not co-located (anti-affinity) with,\nwhere co-located is defined as running on a node whose value of\nthe label with key <topologyKey> matches that of any node on which\na pod of the set of pods is running",
                                "properties": {
                                  "labelSelector": {
                                    "description": "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.",
                                    "properties": {
                                      "matchExpressions": {
                                        "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                        "items": {
                                          "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "key is the label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "matchLabels": {
                                        "additionalProperties": {
                                          "type": "string"
                                        },
                                        "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                        "type": "object"
                                      }
                                    },
                                    "type": "object",
                                    "x-kubernetes-map-type": "atomic"
                                  },
                                  "matchLabelKeys": {
                                    "description": "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.",
                                    "items": {
                                      "type": "string"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "mismatchLabelKeys": {
                                    "description": "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.",
                                    "items": {
                                      "type": "string"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "namespaceSelector": {
                                    "description": "A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means \"this pod's namespace\".\nAn empty selector ({}) matches all namespaces.",
                                    "properties": {
                                      "matchExpressions": {
                                        "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
                                        "items": {
                                          "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
                                          "properties": {
                                            "key": {
                                              "description": "key is the label key that the selector applies to.",
                                              "type": "string"
                                            },
                                            "operator": {
                                              "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
                                              "type": "string"
                                            },
                                            "values": {
                                              "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.",
                                              "items": {
                                                "type": "string"
                                              },
                                              "type": "array",
                                              "x-kubernetes-list-type": "atomic"
                                            }
                                          },
                                          "required": [
                                            "key",
                                            "operator"
                                          ],
                                          "type": "object"
                                        },
                                        "type": "array",
                                        "x-kubernetes-list-type": "atomic"
                                      },
                                      "matchLabels": {
                                        "additionalProperties": {
                                          "type": "string"
                                        },
                                        "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed.",
                                        "type": "object"
                                      }
                                    },
                                    "type": "object",
                                    "x-kubernetes-map-type": "atomic"
                                  },
                                  "namespaces": {
                                    "description": "namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means \"this pod's namespace\".",
                                    "items": {
                                      "type": "string"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "topologyKey": {
                                    "description": "This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.",
                                    "type": "string"
                                  }
                                },
                                "required": [
                                  "topologyKey"
                                ],
                                "type": "object"
                              },
                              "type": "array",
                              "x-kubernetes-list-type": "atomic"
                            }
                          },
                          "type": "object"
                        }
                      },
                      "type": "object"
                    },
                    "nodeSelector": {
                      "additionalProperties": {
                        "type": "string"
                      },
                      "description": "`nodeSelector` allows scheduling of pods only onto nodes that have each of the specified labels.\nFor documentation, refer to https://kubernetes.io/docs/concepts/configuration/assign-pod-node/.",
                      "type": "object",
                      "x-kubernetes-map-type": "atomic"
                    },
                    "priorityClassName": {
                      "description": "If specified, indicates the pod's priority. For documentation, refer to https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/#how-to-use-priority-and-preemption.\nIf not specified, default priority is used, or zero if there is no default.",
                      "type": "string"
                    },
                    "tolerations": {
                      "description": "`tolerations` is a list of tolerations that allow the pod to schedule onto nodes with matching taints.\nFor documentation, refer to https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/pod-v1/#scheduling.",
                      "items": {
                        "description": "The pod this Toleration is attached to tolerates any taint that matches\nthe triple <key,value,effect> using the matching operator <operator>.",
                        "properties": {
                          "effect": {
                            "description": "Effect indicates the taint effect to match. Empty means match all taint effects.\nWhen specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute.",
                            "type": "string"
                          },
                          "key": {
                            "description": "Key is the taint key that the toleration applies to. Empty means match all taint keys.\nIf the key is empty, operator must be Exists; this combination means to match all values and all keys.",
                            "type": "string"
                          },
                          "operator": {
                            "description": "Operator represents a key's relationship to the value.\nValid operators are Exists, Equal, Lt, and Gt. Defaults to Equal.\nExists is equivalent to wildcard for value, so that a pod can\ntolerate all taints of a particular category.\nLt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators).",
                            "type": "string"
                          },
                          "tolerationSeconds": {
                            "description": "TolerationSeconds represents the period of time the toleration (which must be\nof effect NoExecute, otherwise this field is ignored) tolerates the taint. By default,\nit is not set, which means tolerate the taint forever (do not evict). Zero and\nnegative values will be treated as 0 (evict immediately) by the system.",
                            "format": "int64",
                            "type": "integer"
                          },
                          "value": {
                            "description": "Value is the taint value the toleration matches to.\nIf the operator is Exists, the value should be empty, otherwise just a regular string.",
                            "type": "string"
                          }
                        },
                        "type": "object"
                      },
                      "type": "array"
                    }
                  },
                  "type": "object"
                },
                "secondaryNetworks": {
                  "description": "Defines secondary networks to be checked for resources identification.\nTo guarantee a correct identification, indexed values must form an unique identifier across the cluster.\nIf the same index is used by several resources, those resources might be incorrectly labeled.\nIf not provided and the agent feature `SecondaryNetworks` is enabled, secondary networks are detected automatically.",
                  "items": {
                    "properties": {
                      "index": {
                        "description": "`index` is a list of fields to use for indexing the pods. They should form a unique Pod identifier across the cluster.\nCan be any of: `MAC`, `IP`, `Interface`.\nFields absent from the 'k8s.v1.cni.cncf.io/network-status' annotation must not be added to the index.",
                        "items": {
                          "description": "Field to index for secondary network pod identification, can be any of: `MAC`, `IP`, `Interface`.",
                          "enum": [
                            "MAC",
                            "IP",
                            "Interface"
                          ],
                          "type": "string"
                        },
                        "type": "array"
                      },
                      "name": {
                        "description": "Deprecated: `name` is unused.",
                        "type": "string"
                      }
                    },
                    "required": [
                      "index"
                    ],
                    "type": "object"
                  },
                  "type": "array"
                }
              },
              "type": "object"
            },
            "bgpEnrichment": {
              "description": "`bgpEnrichment` enables BGP ASN enrichment by watching FRRConfiguration CRDs (frrk8s.metallb.io/v1beta1).\nWhen enabled, flows are enriched with `SrcASN` and `DstASN` fields based on longest-prefix match against\nadvertised prefixes from FRRConfiguration resources. Requires frr-k8s to be installed in the cluster.",
              "type": "boolean"
            },
            "clusterName": {
              "description": "`clusterName` is the name of the cluster to appear in the flows data.\nIn a multi-cluster context, it makes it possible to identify the flows provenance.\nLeave empty to make it determined automatically.",
              "type": "string"
            },
            "consumerReplicas": {
              "description": "`consumerReplicas` defines the number of replicas (pods) to start for `flowlogs-pipeline`, default is 3.\nThis setting is ignored when `spec.deploymentModel` is `Direct` or when `spec.processor.unmanagedReplicas` is `true`.",
              "format": "int32",
              "minimum": 0,
              "type": "integer"
            },
            "deduper": {
              "description": "`deduper` allows you to sample or drop flows identified as duplicates, in order to save on resource usage.",
              "properties": {
                "mode": {
                  "default": "Disabled",
                  "description": "Set the Processor de-duplication mode. It comes in addition to the Agent-based deduplication, since the Agent cannot de-duplicate same flows reported from different nodes.<br>\n- Use `Drop` to drop every flow considered as duplicates, allowing saving more on resource usage but potentially losing some information such as the network interfaces used from peer, or network events.<br>\n- Use `Sample` to randomly keep only one flow on 50, which is the default, among the ones considered as duplicates. This is a compromise between dropping every duplicate or keeping every duplicate. This sampling action comes in addition to the Agent-based sampling. If both Agent and Processor sampling values are `50`, the combined sampling is 1:2500.<br>\n- Use `Disabled` to turn off Processor-based de-duplication.<br>",
                  "enum": [
                    "Disabled",
                    "Drop",
                    "Sample"
                  ],
                  "type": "string"
                },
                "sampling": {
                  "default": 50,
                  "description": "`sampling` is the sampling interval when deduper `mode` is `Sample`. For example, a value of `50` means that 1 flow in 50 is sampled.",
                  "format": "int32",
                  "minimum": 0,
                  "type": "integer"
                }
              },
              "type": "object"
            },
            "filters": {
              "description": "`filters` lets you define custom filters to limit the amount of generated flows.\nThese filters provide more flexibility than the eBPF Agent filters (in `spec.agent.ebpf.flowFilter`), such as allowing to filter by Kubernetes namespace,\nbut with a lesser improvement in performance.",
              "items": {
                "description": "`FLPFilterSet` defines the desired configuration for FLP-based filtering satisfying all conditions.",
                "properties": {
                  "outputTarget": {
                    "description": "If specified, these filters target a single output: `Loki`, `Metrics` or `Exporters`. By default, all outputs are targeted.",
                    "enum": [
                      "",
                      "Loki",
                      "Metrics",
                      "Exporters"
                    ],
                    "type": "string"
                  },
                  "query": {
                    "description": "A query that selects the network flows to keep. More information about this query language in https://github.com/netobserv/flowlogs-pipeline/blob/main/docs/filtering.md.",
                    "type": "string"
                  },
                  "sampling": {
                    "description": "`sampling` is an optional sampling interval to apply to this filter. For example, a value of `50` means that 1 matching flow in 50 is sampled.",
                    "format": "int32",
                    "minimum": 0,
                    "type": "integer"
                  }
                },
                "type": "object"
              },
              "type": "array"
            },
            "imagePullPolicy": {
              "description": "`imagePullPolicy` is the Kubernetes pull policy for the image defined above",
              "enum": [
                "IfNotPresent",
                "Always",
                "Never"
              ],
              "type": "string"
            },
            "informerCacheProxy": {
              "description": "`informerCacheProxy` (experimental) is the configuration for centralized Kubernetes informers that push cache updates to flowlogs-pipeline processors.\nThis reduces load on the API server by having fewer components running informers, and allows to scale FLP up without paying the cost of new informers.\nIt is not recommended to use on small clusters with few FLP replicas (<4), or when API server load is not a concern.\nThis feature is currently experimental.",
              "properties": {
                "advanced": {
                  "description": "`advanced` allows setting some technical parameters of the informer cache proxy component.",
                  "properties": {
                    "batchSize": {
                      "default": 100,
                      "description": "`batchSize` defines the maximum number of cache entries to send in a single update batch.",
                      "minimum": 1,
                      "type": "integer"
                    },
                    "processorPort": {
                      "default": 9402,
                      "description": "`processorPort` defines the gRPC port where flowlogs-pipeline processors listen for k8s cache updates.",
                      "format": "int32",
                      "maximum": 65535,
                      "minimum": 1,
                      "type": "integer"
                    },
                    "resyncInterval": {
                      "default": 60,
                      "description": "`resyncInterval` defines the interval in seconds to rediscover processors and sync state.",
                      "minimum": 1,
                      "type": "integer"
                    },
                    "sendTimeout": {
                      "default": 10,
                      "description": "`sendTimeout` defines the timeout in seconds for sending updates to processors.",
                      "minimum": 1,
                      "type": "integer"
                    },
                    "updateBufferSize": {
                      "default": 100,
                      "description": "`updateBufferSize` defines the size of the internal update channel buffer.",
                      "minimum": 1,
                      "type": "integer"
                    }
                  },
                  "type": "object"
                },
                "enabled": {
                  "default": false,
                  "description": "`enabled` controls whether to deploy the informer cache proxy.\nWhen `true`, a dedicated deployment watches K8s resources and pushes cache updates via gRPC to FLP processors, reducing API server load.\nWhen `false` (default), each FLP processor uses local informers.\nEnable only on large clusters or when API server load is a concern, as it adds deployment complexity.",
                  "type": "boolean"
                },
                "replicas": {
                  "default": 2,
                  "description": "`replicas` defines the number of replicas for the flowlogs-pipeline-informers deployment.\nFor high availability, a minimum of 2 replicas is required when `enabled` is `true`.",
                  "format": "int32",
                  "minimum": 2,
                  "type": "integer"
                },
                "resources": {
                  "default": {
                    "limits": {
                      "cpu": "200m",
                      "memory": "256Mi"
                    },
                    "requests": {
                      "cpu": "50m",
                      "memory": "128Mi"
                    }
                  },
                  "description": "`resources` are the compute resources required by the informer cache proxy container.\nFor more information, see https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
                  "properties": {
                    "claims": {
                      "description": "Claims lists the names of resources, defined in spec.resourceClaims,\nthat are used by this container.\n\nThis field depends on the\nDynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers.",
                      "items": {
                        "description": "ResourceClaim references one entry in PodSpec.ResourceClaims.",
                        "properties": {
                          "name": {
                            "description": "Name must match the name of one entry in pod.spec.resourceClaims of\nthe Pod where this field is used. It makes that resource available\ninside a container.",
                            "type": "string"
                          },
                          "request": {
                            "description": "Request is the name chosen for a request in the referenced claim.\nIf empty, everything from the claim is made available, otherwise\nonly the result of this request.",
                            "type": "string"
                          }
                        },
                        "required": [
                          "name"
                        ],
                        "type": "object"
                      },
                      "type": "array",
                      "x-kubernetes-list-map-keys": [
                        "name"
                      ],
                      "x-kubernetes-list-type": "map"
                    },
                    "limits": {
                      "additionalProperties": {
                        "anyOf": [
                          {
                            "type": "integer"
                          },
                          {
                            "type": "string"
                          }
                        ],
                        "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                        "x-kubernetes-int-or-string": true
                      },
                      "description": "Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
                      "type": "object"
                    },
                    "requests": {
                      "additionalProperties": {
                        "anyOf": [
                          {
                            "type": "integer"
                          },
                          {
                            "type": "string"
                          }
                        ],
                        "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                        "x-kubernetes-int-or-string": true
                      },
                      "description": "Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
                      "type": "object"
                    }
                  },
                  "type": "object"
                },
                "tls": {
                  "description": "`tls` defines the TLS configuration for the gRPC communication between the informer cache proxy and processors.",
                  "properties": {
                    "providedCertificates": {
                      "description": "mTLS configuration when `type` is set to `Provided`.\n`serverCert` is required. `clientCert` is optional; if provided, mTLS is enabled.",
                      "properties": {
                        "caFile": {
                          "description": "Reference to the CA file.",
                          "properties": {
                            "file": {
                              "description": "File name within the config map or secret.",
                              "type": "string"
                            },
                            "name": {
                              "description": "Name of the config map or secret containing the file.",
                              "type": "string"
                            },
                            "namespace": {
                              "default": "",
                              "description": "Namespace of the config map or secret containing the file. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                              "type": "string"
                            },
                            "type": {
                              "description": "Type for the file reference: `configmap` or `secret`.",
                              "enum": [
                                "configmap",
                                "secret"
                              ],
                              "type": "string"
                            }
                          },
                          "type": "object"
                        },
                        "clientCert": {
                          "description": "TLS client certificate reference, used for mTLS. Leave unset for simple TLS.",
                          "properties": {
                            "certFile": {
                              "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                              "type": "string"
                            },
                            "certKey": {
                              "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                              "type": "string"
                            },
                            "name": {
                              "description": "Name of the config map or secret containing certificates.",
                              "type": "string"
                            },
                            "namespace": {
                              "default": "",
                              "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                              "type": "string"
                            },
                            "type": {
                              "description": "Type for the certificate reference: `configmap` or `secret`.",
                              "enum": [
                                "configmap",
                                "secret"
                              ],
                              "type": "string"
                            }
                          },
                          "type": "object"
                        },
                        "serverCert": {
                          "description": "TLS server certificate reference.",
                          "properties": {
                            "certFile": {
                              "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                              "type": "string"
                            },
                            "certKey": {
                              "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                              "type": "string"
                            },
                            "name": {
                              "description": "Name of the config map or secret containing certificates.",
                              "type": "string"
                            },
                            "namespace": {
                              "default": "",
                              "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                              "type": "string"
                            },
                            "type": {
                              "description": "Type for the certificate reference: `configmap` or `secret`.",
                              "enum": [
                                "configmap",
                                "secret"
                              ],
                              "type": "string"
                            }
                          },
                          "type": "object"
                        }
                      },
                      "type": "object"
                    },
                    "type": {
                      "description": "Select the type of TLS configuration:<br>\n- `Disabled` to not configure TLS for the k8scache endpoint. Disabling TLS results in a less secure deployment model.<br>\n- `Provided` to manually provide cert/key references for mTLS.<br>\n- `Auto` (default) to use OpenShift service-ca for automatic server certificate generation (simple TLS).<br>\n- `Auto-mTLS` to preconfigure mTLS with cert-manager. [Unsupported (*)].<br>\nSee also: https://github.com/netobserv/netobserv-operator/blob/main/docs/TLS.md.",
                      "enum": [
                        "Disabled",
                        "Provided",
                        "Auto",
                        "Auto-mTLS"
                      ],
                      "type": "string"
                    }
                  },
                  "type": "object"
                }
              },
              "type": "object"
            },
            "kafkaConsumerAutoscaler": {
              "description": "`kafkaConsumerAutoscaler` is the spec of a horizontal pod autoscaler to set up for `flowlogs-pipeline-transformer`, which consumes Kafka messages.\nThis setting is ignored when Kafka is disabled.\n\nDeprecated: managed autoscaler will be removed in a future version. You may configure instead an autoscaler of your choice, and set `spec.processor.unmanagedReplicas` to `true`.",
              "properties": {
                "maxReplicas": {
                  "default": 3,
                  "description": "`maxReplicas` is the upper limit for the number of pods that can be set by the autoscaler; cannot be smaller than MinReplicas.",
                  "format": "int32",
                  "type": "integer"
                },
                "metrics": {
                  "description": "Metrics used by the pod autoscaler. For documentation, refer to https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/horizontal-pod-autoscaler-v2/",
                  "items": {
                    "properties": {
                      "containerResource": {
                        "properties": {
                          "container": {
                            "type": "string"
                          },
                          "name": {
                            "type": "string"
                          },
                          "target": {
                            "properties": {
                              "averageUtilization": {
                                "format": "int32",
                                "type": "integer"
                              },
                              "averageValue": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              },
                              "type": {
                                "type": "string"
                              },
                              "value": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              }
                            },
                            "required": [
                              "type"
                            ],
                            "type": "object"
                          }
                        },
                        "required": [
                          "container",
                          "name",
                          "target"
                        ],
                        "type": "object"
                      },
                      "external": {
                        "properties": {
                          "metric": {
                            "properties": {
                              "name": {
                                "type": "string"
                              },
                              "selector": {
                                "properties": {
                                  "matchExpressions": {
                                    "items": {
                                      "properties": {
                                        "key": {
                                          "type": "string"
                                        },
                                        "operator": {
                                          "type": "string"
                                        },
                                        "values": {
                                          "items": {
                                            "type": "string"
                                          },
                                          "type": "array",
                                          "x-kubernetes-list-type": "atomic"
                                        }
                                      },
                                      "required": [
                                        "key",
                                        "operator"
                                      ],
                                      "type": "object"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "matchLabels": {
                                    "additionalProperties": {
                                      "type": "string"
                                    },
                                    "type": "object"
                                  }
                                },
                                "type": "object",
                                "x-kubernetes-map-type": "atomic"
                              }
                            },
                            "required": [
                              "name"
                            ],
                            "type": "object"
                          },
                          "target": {
                            "properties": {
                              "averageUtilization": {
                                "format": "int32",
                                "type": "integer"
                              },
                              "averageValue": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              },
                              "type": {
                                "type": "string"
                              },
                              "value": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              }
                            },
                            "required": [
                              "type"
                            ],
                            "type": "object"
                          }
                        },
                        "required": [
                          "metric",
                          "target"
                        ],
                        "type": "object"
                      },
                      "object": {
                        "properties": {
                          "describedObject": {
                            "properties": {
                              "apiVersion": {
                                "type": "string"
                              },
                              "kind": {
                                "type": "string"
                              },
                              "name": {
                                "type": "string"
                              }
                            },
                            "required": [
                              "kind",
                              "name"
                            ],
                            "type": "object"
                          },
                          "metric": {
                            "properties": {
                              "name": {
                                "type": "string"
                              },
                              "selector": {
                                "properties": {
                                  "matchExpressions": {
                                    "items": {
                                      "properties": {
                                        "key": {
                                          "type": "string"
                                        },
                                        "operator": {
                                          "type": "string"
                                        },
                                        "values": {
                                          "items": {
                                            "type": "string"
                                          },
                                          "type": "array",
                                          "x-kubernetes-list-type": "atomic"
                                        }
                                      },
                                      "required": [
                                        "key",
                                        "operator"
                                      ],
                                      "type": "object"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "matchLabels": {
                                    "additionalProperties": {
                                      "type": "string"
                                    },
                                    "type": "object"
                                  }
                                },
                                "type": "object",
                                "x-kubernetes-map-type": "atomic"
                              }
                            },
                            "required": [
                              "name"
                            ],
                            "type": "object"
                          },
                          "target": {
                            "properties": {
                              "averageUtilization": {
                                "format": "int32",
                                "type": "integer"
                              },
                              "averageValue": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              },
                              "type": {
                                "type": "string"
                              },
                              "value": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              }
                            },
                            "required": [
                              "type"
                            ],
                            "type": "object"
                          }
                        },
                        "required": [
                          "describedObject",
                          "metric",
                          "target"
                        ],
                        "type": "object"
                      },
                      "pods": {
                        "properties": {
                          "metric": {
                            "properties": {
                              "name": {
                                "type": "string"
                              },
                              "selector": {
                                "properties": {
                                  "matchExpressions": {
                                    "items": {
                                      "properties": {
                                        "key": {
                                          "type": "string"
                                        },
                                        "operator": {
                                          "type": "string"
                                        },
                                        "values": {
                                          "items": {
                                            "type": "string"
                                          },
                                          "type": "array",
                                          "x-kubernetes-list-type": "atomic"
                                        }
                                      },
                                      "required": [
                                        "key",
                                        "operator"
                                      ],
                                      "type": "object"
                                    },
                                    "type": "array",
                                    "x-kubernetes-list-type": "atomic"
                                  },
                                  "matchLabels": {
                                    "additionalProperties": {
                                      "type": "string"
                                    },
                                    "type": "object"
                                  }
                                },
                                "type": "object",
                                "x-kubernetes-map-type": "atomic"
                              }
                            },
                            "required": [
                              "name"
                            ],
                            "type": "object"
                          },
                          "target": {
                            "properties": {
                              "averageUtilization": {
                                "format": "int32",
                                "type": "integer"
                              },
                              "averageValue": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              },
                              "type": {
                                "type": "string"
                              },
                              "value": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              }
                            },
                            "required": [
                              "type"
                            ],
                            "type": "object"
                          }
                        },
                        "required": [
                          "metric",
                          "target"
                        ],
                        "type": "object"
                      },
                      "resource": {
                        "properties": {
                          "name": {
                            "type": "string"
                          },
                          "target": {
                            "properties": {
                              "averageUtilization": {
                                "format": "int32",
                                "type": "integer"
                              },
                              "averageValue": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              },
                              "type": {
                                "type": "string"
                              },
                              "value": {
                                "anyOf": [
                                  {
                                    "type": "integer"
                                  },
                                  {
                                    "type": "string"
                                  }
                                ],
                                "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                                "x-kubernetes-int-or-string": true
                              }
                            },
                            "required": [
                              "type"
                            ],
                            "type": "object"
                          }
                        },
                        "required": [
                          "name",
                          "target"
                        ],
                        "type": "object"
                      },
                      "type": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "type": "object"
                  },
                  "type": "array"
                },
                "minReplicas": {
                  "description": "`minReplicas` is the lower limit for the number of replicas to which the autoscaler\ncan scale down. It defaults to 1 pod. minReplicas is allowed to be 0 if the\nalpha feature gate HPAScaleToZero is enabled and at least one Object or External\nmetric is configured. Scaling is active as long as at least one metric value is\navailable.",
                  "format": "int32",
                  "type": "integer"
                },
                "status": {
                  "default": "Disabled",
                  "description": "`status` describes the desired status regarding deploying an horizontal pod autoscaler.<br>\n- `Disabled` does not deploy an horizontal pod autoscaler.<br>\n- `Enabled` deploys an horizontal pod autoscaler.<br>",
                  "enum": [
                    "Disabled",
                    "Enabled"
                  ],
                  "type": "string"
                }
              },
              "type": "object"
            },
            "kafkaConsumerBatchSize": {
              "description": "`kafkaConsumerBatchSize` indicates to the broker the maximum batch size, in bytes, that the consumer accepts. Ignored when not using Kafka. Default: 10MB.",
              "type": "integer"
            },
            "kafkaConsumerQueueCapacity": {
              "description": "`kafkaConsumerQueueCapacity` defines the capacity of the internal message queue used in the Kafka consumer client. Ignored when not using Kafka. Default: 1000.",
              "type": "integer"
            },
            "kafkaConsumerReplicas": {
              "description": "`kafkaConsumerReplicas` defines the number of replicas (pods) to start for `flowlogs-pipeline-transformer`, which consumes Kafka messages.\nThis setting is ignored when Kafka is disabled.\n\nDeprecated: use `spec.processor.consumerReplicas` instead.",
              "format": "int32",
              "minimum": 0,
              "type": "integer"
            },
            "logLevel": {
              "description": "`logLevel` of the processor runtime",
              "enum": [
                "trace",
                "debug",
                "info",
                "warn",
                "error",
                "fatal",
                "panic"
              ],
              "type": "string"
            },
            "logTypes": {
              "description": "`logTypes` defines the desired record types to generate. Possible values are:<br>\n- `Flows` to export regular network flows. This is the default.<br>\n- `Conversations` to generate events for started conversations, ended conversations as well as periodic \"tick\" updates. Note that in this mode, Prometheus metrics are not accurate on long-standing conversations.<br>\n- `EndedConversations` to generate only ended conversations events. Note that in this mode, Prometheus metrics are not accurate on long-standing conversations.<br>\n- `All` to generate both network flows and all conversations events. It is not recommended due to the impact on resources footprint.<br>",
              "enum": [
                "Flows",
                "Conversations",
                "EndedConversations",
                "All"
              ],
              "type": "string"
            },
            "metrics": {
              "description": "`Metrics` define the processor configuration regarding metrics",
              "properties": {
                "additionalIncludeList": {
                  "description": "`additionalIncludeList` is a list of metric names to include in addition to the default metrics.\nUnlike `includeList`, this appends to the default list rather than replacing it.\nThis field is mutually exclusive with `includeList`. If `includeList` is set, `additionalIncludeList` is ignored.\nThe names correspond to the names in Prometheus without the prefix. For example,\n`namespace_egress_packets_total` shows up as `netobserv_namespace_egress_packets_total` in Prometheus.\nNote that the more metrics you add, the bigger is the impact on Prometheus workload resources.\nMore information, with full list of available metrics: https://github.com/netobserv/netobserv-operator/blob/main/docs/Metrics.md",
                  "items": {
                    "description": "Metric name. More information in https://github.com/netobserv/netobserv-operator/blob/main/docs/Metrics.md.",
                    "enum": [
                      "namespace_egress_bytes_total",
                      "namespace_egress_packets_total",
                      "namespace_ingress_bytes_total",
                      "namespace_ingress_packets_total",
                      "namespace_flows_total",
                      "node_egress_bytes_total",
                      "node_egress_packets_total",
                      "node_ingress_bytes_total",
                      "node_ingress_packets_total",
                      "node_flows_total",
                      "workload_egress_bytes_total",
                      "workload_egress_packets_total",
                      "workload_ingress_bytes_total",
                      "workload_ingress_packets_total",
                      "workload_flows_total",
                      "namespace_drop_bytes_total",
                      "namespace_drop_packets_total",
                      "node_drop_bytes_total",
                      "node_drop_packets_total",
                      "workload_drop_bytes_total",
                      "workload_drop_packets_total",
                      "namespace_rtt_seconds",
                      "node_rtt_seconds",
                      "workload_rtt_seconds",
                      "namespace_dns_latency_seconds",
                      "node_dns_latency_seconds",
                      "workload_dns_latency_seconds",
                      "namespace_dns_flows_total",
                      "node_dns_flows_total",
                      "workload_dns_flows_total",
                      "node_network_policy_events_total",
                      "namespace_network_policy_events_total",
                      "workload_network_policy_events_total",
                      "node_ipsec_flows_total",
                      "namespace_ipsec_flows_total",
                      "workload_ipsec_flows_total",
                      "node_tls_flows_total",
                      "namespace_tls_flows_total",
                      "workload_tls_flows_total",
                      "node_to_node_ingress_flows_total"
                    ],
                    "type": "string"
                  },
                  "type": "array"
                },
                "disableAlerts": {
                  "description": "`disableAlerts` is a list of alert groups that should be disabled from the default set of alerts.\nPossible values are: `NetObservNoFlows`, `NetObservLokiError`, `PacketDropsByKernel`, `PacketDropsByDevice`, `IPsecErrors`, `NetpolDenied`,\n`LatencyHighTrend`, `DNSErrors`, `DNSNxDomain`, `ExternalEgressHighTrend`, `ExternalIngressHighTrend`, `Ingress5xxErrors`, `IngressHTTPLatencyTrend`, `TLSInsecureVersion`.\nMore information on alerts: https://github.com/netobserv/netobserv-operator/blob/main/docs/HealthRules.md",
                  "items": {
                    "type": "string"
                  },
                  "type": "array"
                },
                "healthRules": {
                  "description": "`healthRules` is a list of health rules to be created for Prometheus, organized by templates and variants.\nEach health rule can be configured to generate either alerts or recording rules based on the mode field.\nMore information on health rules: https://github.com/netobserv/netobserv-operator/blob/main/docs/HealthRules.md",
                  "items": {
                    "properties": {
                      "mode": {
                        "default": "Alert",
                        "description": "Mode defines whether this health rule should be generated as an alert or a recording rule.\nPossible values are: `Alert` (default), `Recording`.\nRecording rules violations are visible in the Network Health dashboard without generating any Prometheus alert.\nThis provides an alternative way of getting Health information for SRE and cluster admins who may find\nmany new alerts burdensome.",
                        "enum": [
                          "Alert",
                          "Recording"
                        ],
                        "type": "string"
                      },
                      "template": {
                        "description": "Health rule template name.\nPossible values are: `PacketDropsByKernel`, `PacketDropsByDevice`, `IPsecErrors`, `NetpolDenied`,\n`LatencyHighTrend`, `DNSErrors`, `DNSNxDomain`, `ExternalEgressHighTrend`, `ExternalIngressHighTrend`, `Ingress5xxErrors`, `IngressHTTPLatencyTrend`, `TLSInsecureVersion`.\nNote: `NetObservNoFlows` and `NetObservLokiError` are alert-only and cannot be used as health rules.\nMore information on health rules: https://github.com/netobserv/netobserv-operator/blob/main/docs/HealthRules.md",
                        "enum": [
                          "PacketDropsByKernel",
                          "PacketDropsByDevice",
                          "IPsecErrors",
                          "NetpolDenied",
                          "LatencyHighTrend",
                          "DNSErrors",
                          "DNSNxDomain",
                          "ExternalEgressHighTrend",
                          "ExternalIngressHighTrend",
                          "Ingress5xxErrors",
                          "IngressHTTPLatencyTrend",
                          "TLSInsecureVersion"
                        ],
                        "type": "string"
                      },
                      "variants": {
                        "description": "A list of variants for this template",
                        "items": {
                          "properties": {
                            "groupBy": {
                              "description": "Optional grouping criteria, possible values are: `Node`, `Namespace`, `Workload`.",
                              "enum": [
                                "",
                                "Node",
                                "Namespace",
                                "Workload"
                              ],
                              "type": "string"
                            },
                            "lowVolumeThreshold": {
                              "description": "The low volume threshold allows to ignore metrics with a too low volume of traffic, in order to improve signal-to-noise.\nIt is provided as an absolute rate (bytes per second or packets per second, depending on the context).\nWhen provided, it must be parsable as a float.",
                              "type": "string"
                            },
                            "mode": {
                              "description": "Mode overrides the health rule mode for this specific variant.\nIf not specified, inherits from the parent health rule's mode.\nPossible values are: `Alert`, `Recording`.",
                              "enum": [
                                "Alert",
                                "Recording"
                              ],
                              "type": "string"
                            },
                            "thresholds": {
                              "description": "Thresholds of the health rule per severity.\nThey are expressed as a percentage of errors above which the alert is triggered. They must be parsable as floats.\nRequired for both alert and recording modes",
                              "properties": {
                                "critical": {
                                  "description": "Threshold for severity `critical`. Leave empty to not generate a Critical alert.",
                                  "type": "string"
                                },
                                "info": {
                                  "description": "Threshold for severity `info`. Leave empty to not generate an Info alert.",
                                  "type": "string"
                                },
                                "warning": {
                                  "description": "Threshold for severity `warning`. Leave empty to not generate a Warning alert.",
                                  "type": "string"
                                }
                              },
                              "type": "object"
                            },
                            "trendDuration": {
                              "description": "For trending health rules, the duration interval for baseline comparison. For example, \"2h\" means comparing against a 2-hours average. Defaults to 2h.",
                              "type": "string"
                            },
                            "trendOffset": {
                              "description": "For trending health rules, the time offset for baseline comparison. For example, \"1d\" means comparing against yesterday. Defaults to 1d.",
                              "type": "string"
                            }
                          },
                          "required": [
                            "thresholds"
                          ],
                          "type": "object"
                        },
                        "type": "array"
                      }
                    },
                    "required": [
                      "template",
                      "variants"
                    ],
                    "type": "object"
                  },
                  "type": "array"
                },
                "includeList": {
                  "description": "`includeList` is a list of metric names to specify which ones to generate.\nThe names correspond to the names in Prometheus without the prefix. For example,\n`namespace_egress_packets_total` shows up as `netobserv_namespace_egress_packets_total` in Prometheus.\nNote that the more metrics you add, the bigger is the impact on Prometheus workload resources.\nMetrics enabled by default are:\n`namespace_flows_total`, `node_ingress_bytes_total`, `node_egress_bytes_total`, `workload_ingress_bytes_total`,\n`workload_egress_bytes_total`, `namespace_drop_packets_total` (when `PacketDrop` feature is enabled),\n`namespace_rtt_seconds` (when `FlowRTT` feature is enabled), `namespace_dns_latency_seconds` and `namespace_dns_flows_total` (when `DNSTracking` feature is enabled),\n`namespace_network_policy_events_total` (when `NetworkEvents` feature is enabled).\nMore information, with full list of available metrics: https://github.com/netobserv/netobserv-operator/blob/main/docs/Metrics.md",
                  "items": {
                    "description": "Metric name. More information in https://github.com/netobserv/netobserv-operator/blob/main/docs/Metrics.md.",
                    "enum": [
                      "namespace_egress_bytes_total",
                      "namespace_egress_packets_total",
                      "namespace_ingress_bytes_total",
                      "namespace_ingress_packets_total",
                      "namespace_flows_total",
                      "node_egress_bytes_total",
                      "node_egress_packets_total",
                      "node_ingress_bytes_total",
                      "node_ingress_packets_total",
                      "node_flows_total",
                      "workload_egress_bytes_total",
                      "workload_egress_packets_total",
                      "workload_ingress_bytes_total",
                      "workload_ingress_packets_total",
                      "workload_flows_total",
                      "namespace_drop_bytes_total",
                      "namespace_drop_packets_total",
                      "node_drop_bytes_total",
                      "node_drop_packets_total",
                      "workload_drop_bytes_total",
                      "workload_drop_packets_total",
                      "namespace_rtt_seconds",
                      "node_rtt_seconds",
                      "workload_rtt_seconds",
                      "namespace_dns_latency_seconds",
                      "node_dns_latency_seconds",
                      "workload_dns_latency_seconds",
                      "namespace_dns_flows_total",
                      "node_dns_flows_total",
                      "workload_dns_flows_total",
                      "node_network_policy_events_total",
                      "namespace_network_policy_events_total",
                      "workload_network_policy_events_total",
                      "node_ipsec_flows_total",
                      "namespace_ipsec_flows_total",
                      "workload_ipsec_flows_total",
                      "node_tls_flows_total",
                      "namespace_tls_flows_total",
                      "workload_tls_flows_total",
                      "node_to_node_ingress_flows_total"
                    ],
                    "type": "string"
                  },
                  "type": "array"
                },
                "server": {
                  "description": "Metrics server endpoint configuration for Prometheus scraper",
                  "properties": {
                    "port": {
                      "description": "The metrics server HTTP port.",
                      "format": "int32",
                      "maximum": 65535,
                      "minimum": 1,
                      "type": "integer"
                    },
                    "scrapeInterval": {
                      "description": "Prometheus scraping interval, how often metrics are pulled.",
                      "format": "duration",
                      "type": "string"
                    },
                    "tls": {
                      "description": "TLS configuration.",
                      "properties": {
                        "insecureSkipVerify": {
                          "default": false,
                          "description": "`insecureSkipVerify` allows skipping client-side verification of the provided certificate.\nIf set to `true`, the `providedCaFile` field is ignored. For security, this should not be used other than for testing or demo.",
                          "type": "boolean"
                        },
                        "provided": {
                          "description": "TLS configuration when `type` is set to `Provided`.",
                          "properties": {
                            "certFile": {
                              "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                              "type": "string"
                            },
                            "certKey": {
                              "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                              "type": "string"
                            },
                            "name": {
                              "description": "Name of the config map or secret containing certificates.",
                              "type": "string"
                            },
                            "namespace": {
                              "default": "",
                              "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                              "type": "string"
                            },
                            "type": {
                              "description": "Type for the certificate reference: `configmap` or `secret`.",
                              "enum": [
                                "configmap",
                                "secret"
                              ],
                              "type": "string"
                            }
                          },
                          "type": "object"
                        },
                        "providedCaFile": {
                          "description": "Reference to the CA file when `type` is set to `Provided`.",
                          "properties": {
                            "file": {
                              "description": "File name within the config map or secret.",
                              "type": "string"
                            },
                            "name": {
                              "description": "Name of the config map or secret containing the file.",
                              "type": "string"
                            },
                            "namespace": {
                              "default": "",
                              "description": "Namespace of the config map or secret containing the file. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                              "type": "string"
                            },
                            "type": {
                              "description": "Type for the file reference: `configmap` or `secret`.",
                              "enum": [
                                "configmap",
                                "secret"
                              ],
                              "type": "string"
                            }
                          },
                          "type": "object"
                        },
                        "type": {
                          "description": "Select the type of TLS configuration:<br>\n- `Disabled` (default) to not configure TLS for the endpoint.<br>\n- `Provided` to manually provide cert file and a key file. [Unsupported (*)].<br>\n- `Auto` to use OpenShift auto generated certificate using annotations.<br>",
                          "enum": [
                            "Disabled",
                            "Provided",
                            "Auto"
                          ],
                          "type": "string"
                        }
                      },
                      "type": "object"
                    }
                  },
                  "type": "object"
                }
              },
              "type": "object"
            },
            "multiClusterDeployment": {
              "description": "Set `multiClusterDeployment` to `true` to enable multi clusters feature. This adds `clusterName` label to flows data",
              "type": "boolean"
            },
            "resources": {
              "description": "`resources` are the compute resources required by this container.\nFor more information, see https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
              "properties": {
                "claims": {
                  "description": "Claims lists the names of resources, defined in spec.resourceClaims,\nthat are used by this container.\n\nThis field depends on the\nDynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers.",
                  "items": {
                    "description": "ResourceClaim references one entry in PodSpec.ResourceClaims.",
                    "properties": {
                      "name": {
                        "description": "Name must match the name of one entry in pod.spec.resourceClaims of\nthe Pod where this field is used. It makes that resource available\ninside a container.",
                        "type": "string"
                      },
                      "request": {
                        "description": "Request is the name chosen for a request in the referenced claim.\nIf empty, everything from the claim is made available, otherwise\nonly the result of this request.",
                        "type": "string"
                      }
                    },
                    "required": [
                      "name"
                    ],
                    "type": "object"
                  },
                  "type": "array",
                  "x-kubernetes-list-map-keys": [
                    "name"
                  ],
                  "x-kubernetes-list-type": "map"
                },
                "limits": {
                  "additionalProperties": {
                    "anyOf": [
                      {
                        "type": "integer"
                      },
                      {
                        "type": "string"
                      }
                    ],
                    "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                    "x-kubernetes-int-or-string": true
                  },
                  "description": "Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
                  "type": "object"
                },
                "requests": {
                  "additionalProperties": {
                    "anyOf": [
                      {
                        "type": "integer"
                      },
                      {
                        "type": "string"
                      }
                    ],
                    "pattern": "^(\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))(([KMGTPE]i)|[numkMGTPE]|([eE](\\+|-)?(([0-9]+(\\.[0-9]*)?)|(\\.[0-9]+))))?$",
                    "x-kubernetes-int-or-string": true
                  },
                  "description": "Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
                  "type": "object"
                }
              },
              "type": "object"
            },
            "service": {
              "description": "Service configuration, only used when `spec.deploymentModel` is `Service`.",
              "properties": {
                "providedCertificates": {
                  "description": "TLS or mTLS configuration when `type` is set to `Provided`.",
                  "properties": {
                    "caFile": {
                      "description": "Reference to the CA file.",
                      "properties": {
                        "file": {
                          "description": "File name within the config map or secret.",
                          "type": "string"
                        },
                        "name": {
                          "description": "Name of the config map or secret containing the file.",
                          "type": "string"
                        },
                        "namespace": {
                          "default": "",
                          "description": "Namespace of the config map or secret containing the file. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                          "type": "string"
                        },
                        "type": {
                          "description": "Type for the file reference: `configmap` or `secret`.",
                          "enum": [
                            "configmap",
                            "secret"
                          ],
                          "type": "string"
                        }
                      },
                      "type": "object"
                    },
                    "clientCert": {
                      "description": "TLS client certificate reference, used for mTLS. Leave unset for simple TLS.",
                      "properties": {
                        "certFile": {
                          "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                          "type": "string"
                        },
                        "certKey": {
                          "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                          "type": "string"
                        },
                        "name": {
                          "description": "Name of the config map or secret containing certificates.",
                          "type": "string"
                        },
                        "namespace": {
                          "default": "",
                          "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                          "type": "string"
                        },
                        "type": {
                          "description": "Type for the certificate reference: `configmap` or `secret`.",
                          "enum": [
                            "configmap",
                            "secret"
                          ],
                          "type": "string"
                        }
                      },
                      "type": "object"
                    },
                    "serverCert": {
                      "description": "TLS server certificate reference.",
                      "properties": {
                        "certFile": {
                          "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                          "type": "string"
                        },
                        "certKey": {
                          "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                          "type": "string"
                        },
                        "name": {
                          "description": "Name of the config map or secret containing certificates.",
                          "type": "string"
                        },
                        "namespace": {
                          "default": "",
                          "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                          "type": "string"
                        },
                        "type": {
                          "description": "Type for the certificate reference: `configmap` or `secret`.",
                          "enum": [
                            "configmap",
                            "secret"
                          ],
                          "type": "string"
                        }
                      },
                      "type": "object"
                    }
                  },
                  "type": "object"
                },
                "tlsType": {
                  "description": "Select the type of TLS configuration:<br>\n- `Disabled` to not configure TLS for the endpoint. Disabling TLS results in a less secure deployment model.<br>\n- `Provided` to manually provide the key and certificate references.<br>\n- `Auto` (default) to enable automatically based on the running environment.<br>\n- `Auto-mTLS` to preconfigure mTLS. [Unsupported (*)].<br>\nSee also: https://github.com/netobserv/netobserv-operator/blob/main/docs/TLS.md.",
                  "enum": [
                    "Disabled",
                    "Provided",
                    "Auto",
                    "Auto-mTLS"
                  ],
                  "type": "string"
                }
              },
              "type": "object"
            },
            "slicesConfig": {
              "description": "Global configuration managing FlowCollectorSlices custom resources.",
              "properties": {
                "collectionMode": {
                  "default": "AlwaysCollect",
                  "description": "`collectionMode` determines how the FlowCollectorSlice custom resources impacts the flow collection process:<br>\n- When set to `AlwaysCollect`, all flows are collected regardless of the presence of FlowCollectorSlice.<br>\n- When set to `AllowList`, only the flows related to namespaces where a FlowCollectorSlice resource is present, or configured via the global `namespacesAllowList`, are collected.<br>",
                  "enum": [
                    "AlwaysCollect",
                    "AllowList"
                  ],
                  "type": "string"
                },
                "enable": {
                  "description": "`enable` determines if the FlowCollectorSlice feature is enabled. If not, all resources of kind FlowCollectorSlice are simply ignored.",
                  "type": "boolean"
                },
                "namespacesAllowList": {
                  "description": "`namespacesAllowList` is a list of namespaces for which flows are always collected, regardless of the presence of FlowCollectorSlice in those namespaces.\nAn entry enclosed by slashes, such as `/openshift-.*/`, is matched as a regular expression.\nThis setting is ignored if `collectionMode` is different from `AllowList`.",
                  "items": {
                    "type": "string"
                  },
                  "type": "array"
                }
              },
              "type": "object"
            },
            "subnetLabels": {
              "description": "`subnetLabels` allows to define custom labels on subnets and IPs and to enable automatic labeling of recognized subnets, which is used to identify cluster external traffic.\nWhen a subnet matches the source or destination IP of a flow, a corresponding field is added: `SrcSubnetLabel` or `DstSubnetLabel`.",
              "properties": {
                "autoDetect": {
                  "description": "`autoDetect` allows, when set to `true`, to detect automatically the machines, pods and services subnets based on\nOpenShift configuration. Indirectly, this is a way to accurately detect\nexternal traffic: flows that are not labeled for those subnets are external to the cluster. Enabled by default.",
                  "type": "boolean"
                },
                "customLabels": {
                  "description": "`customLabels` allows you to customize subnets and IPs labeling, such as to identify cluster external workloads or web services.\nExternal subnets must be labeled with the prefix `EXT:`, or not labeled at all, in order to work with default quick filters and some metrics examples provided.<br/>\nIf `autoDetect` is disabled, it is recommended to manually configure labels for the cluster subnets, to distinguish internal traffic from external traffic.<br/>\nIf `autoDetect` is enabled, `customLabels` overrides the detected subnets when they overlap.<br/>",
                  "items": {
                    "description": "SubnetLabel allows to label subnets and IPs, such as to identify cluster-external workloads or web services.",
                    "properties": {
                      "cidrs": {
                        "description": "List of CIDRs, such as `[\"1.2.3.4/32\"]`.",
                        "items": {
                          "type": "string"
                        },
                        "type": "array"
                      },
                      "name": {
                        "description": "Label name, used to flag matching flows.\nExternal subnets must be labeled with the prefix `EXT:`, or not labeled at all, in order to work with default quick filters and some metrics examples provided.<br/>",
                        "pattern": "^[a-zA-Z_:-][a-zA-Z0-9_:-]*$",
                        "type": "string"
                      }
                    },
                    "required": [
                      "cidrs",
                      "name"
                    ],
                    "type": "object"
                  },
                  "type": "array"
                },
                "openShiftAutoDetect": {
                  "description": "`openShiftAutoDetect` allows, when set to `true`, to detect automatically the machines, pods and services subnets based on\nOpenShift configuration. Indirectly, this is a way to accurately detect\nexternal traffic: flows that are not labeled for those subnets are external to the cluster.\n\nDeprecated: use `autoDetect` instead.",
                  "type": "boolean"
                }
              },
              "type": "object"
            },
            "unmanagedReplicas": {
              "description": "If `unmanagedReplicas` is `true`, the operator will not reconcile `consumerReplicas`. This is useful when using a pod autoscaler.",
              "type": "boolean"
            }
          },
          "type": "object"
        },
        "profile": {
          "description": "`profile` defines a preset configuration for a few FlowCollector default settings. Any value explicitly set in the FlowCollector resource\noverrides the profile values. Possible profiles are:<br>\n- `Low`: Low precision, with low resource usage and minimal impact on the cluster. In this mode, Loki is disabled, sampling is set to 400, there is no special eBPF feature enabled and eBPF `cacheMaxFlows` is decreased to 50K.<br>\n- `High`: High precision profile, with more features enabled, but potentially a more significant impact on the cluster resources. This mode assumes Loki is installed, sampling is set to 1 (all packets are sampled), and these eBPF features are enabled: `DNSTracking`, `FlowRTT`, `PacketDrop`, `SecondaryNetworks`, `TLSTracking` and `UDNMapping`.<br>\n- `Default`: Medium precision, suitable for most installations, equivalent to no profile.<br>",
          "enum": [
            "Low",
            "High",
            "Default"
          ],
          "type": "string"
        },
        "prometheus": {
          "description": "`prometheus` defines Prometheus settings, such as querier configuration used to fetch metrics from the Console plugin.",
          "properties": {
            "querier": {
              "description": "Prometheus querying configuration, such as client settings, used in the Console plugin.",
              "properties": {
                "enable": {
                  "description": "When `enable` is `true`, the web console queries flow metrics from Prometheus instead of Loki whenever possible.\nIt is enabled by default: set it to `false` to disable this feature.\nThe web console can use either Loki or Prometheus as a data source for metrics (see also `spec.loki`), or both.\nNot all queries are transposable from Loki to Prometheus. Hence, if Loki is disabled, some features of the plugin are disabled as well,\nsuch as getting per-pod information or viewing raw flows.\nIf both Prometheus and Loki are enabled, Prometheus takes precedence and Loki is used as a fallback for queries that Prometheus cannot handle.\nIf they are both disabled, the web console is not deployed.",
                  "type": "boolean"
                },
                "manual": {
                  "description": "Prometheus configuration for `Manual` mode.",
                  "properties": {
                    "alertManager": {
                      "description": "AlertManager configuration. This is used in the console to query silenced alerts, for displaying health information.\nIt can be left empty to use the Console API instead.\n[Unsupported (*)].",
                      "properties": {
                        "tls": {
                          "description": "TLS client configuration for Prometheus AlertManager URL.",
                          "properties": {
                            "caCert": {
                              "description": "`caCert` defines the reference of the certificate for the Certificate Authority.",
                              "properties": {
                                "certFile": {
                                  "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                                  "type": "string"
                                },
                                "certKey": {
                                  "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                                  "type": "string"
                                },
                                "name": {
                                  "description": "Name of the config map or secret containing certificates.",
                                  "type": "string"
                                },
                                "namespace": {
                                  "default": "",
                                  "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                                  "type": "string"
                                },
                                "type": {
                                  "description": "Type for the certificate reference: `configmap` or `secret`.",
                                  "enum": [
                                    "configmap",
                                    "secret"
                                  ],
                                  "type": "string"
                                }
                              },
                              "type": "object"
                            },
                            "enable": {
                              "default": false,
                              "description": "Enable TLS",
                              "type": "boolean"
                            },
                            "insecureSkipVerify": {
                              "default": false,
                              "description": "`insecureSkipVerify` allows skipping client-side verification of the server certificate.\nIf set to `true`, the `caCert` field is ignored. For security, this should not be used other than for testing or demo.",
                              "type": "boolean"
                            },
                            "userCert": {
                              "description": "`userCert` defines the user certificate reference and is used for mTLS. When you use one-way TLS, you can ignore this property.",
                              "properties": {
                                "certFile": {
                                  "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                                  "type": "string"
                                },
                                "certKey": {
                                  "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                                  "type": "string"
                                },
                                "name": {
                                  "description": "Name of the config map or secret containing certificates.",
                                  "type": "string"
                                },
                                "namespace": {
                                  "default": "",
                                  "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                                  "type": "string"
                                },
                                "type": {
                                  "description": "Type for the certificate reference: `configmap` or `secret`.",
                                  "enum": [
                                    "configmap",
                                    "secret"
                                  ],
                                  "type": "string"
                                }
                              },
                              "type": "object"
                            }
                          },
                          "type": "object"
                        },
                        "url": {
                          "description": "`url` is the address of an existing Prometheus AlertManager service to use for querying alerts.",
                          "type": "string"
                        }
                      },
                      "type": "object"
                    },
                    "forwardUserToken": {
                      "description": "Set `true` to forward logged in user token in queries to Prometheus",
                      "type": "boolean"
                    },
                    "tls": {
                      "description": "TLS client configuration for Prometheus URL.",
                      "properties": {
                        "caCert": {
                          "description": "`caCert` defines the reference of the certificate for the Certificate Authority.",
                          "properties": {
                            "certFile": {
                              "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                              "type": "string"
                            },
                            "certKey": {
                              "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                              "type": "string"
                            },
                            "name": {
                              "description": "Name of the config map or secret containing certificates.",
                              "type": "string"
                            },
                            "namespace": {
                              "default": "",
                              "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                              "type": "string"
                            },
                            "type": {
                              "description": "Type for the certificate reference: `configmap` or `secret`.",
                              "enum": [
                                "configmap",
                                "secret"
                              ],
                              "type": "string"
                            }
                          },
                          "type": "object"
                        },
                        "enable": {
                          "default": false,
                          "description": "Enable TLS",
                          "type": "boolean"
                        },
                        "insecureSkipVerify": {
                          "default": false,
                          "description": "`insecureSkipVerify` allows skipping client-side verification of the server certificate.\nIf set to `true`, the `caCert` field is ignored. For security, this should not be used other than for testing or demo.",
                          "type": "boolean"
                        },
                        "userCert": {
                          "description": "`userCert` defines the user certificate reference and is used for mTLS. When you use one-way TLS, you can ignore this property.",
                          "properties": {
                            "certFile": {
                              "description": "`certFile` defines the path to the certificate file name within the config map or secret.",
                              "type": "string"
                            },
                            "certKey": {
                              "description": "`certKey` defines the path to the certificate private key file name within the config map or secret. Omit when the key is not necessary.",
                              "type": "string"
                            },
                            "name": {
                              "description": "Name of the config map or secret containing certificates.",
                              "type": "string"
                            },
                            "namespace": {
                              "default": "",
                              "description": "Namespace of the config map or secret containing certificates. If omitted, the default is to use the same namespace as where NetObserv is deployed.\nIf the namespace is different, the config map or the secret is copied so that it can be mounted as required.",
                              "type": "string"
                            },
                            "type": {
                              "description": "Type for the certificate reference: `configmap` or `secret`.",
                              "enum": [
                                "configmap",
                                "secret"
                              ],
                              "type": "string"
                            }
                          },
                          "type": "object"
                        }
                      },
                      "type": "object"
                    },
                    "url": {
                      "description": "`url` is the address of an existing Prometheus service to use for querying metrics.",
                      "type": "string"
                    }
                  },
                  "type": "object"
                },
                "mode": {
                  "default": "Auto",
                  "description": "`mode` must be set according to the type of Prometheus installation that stores NetObserv metrics:<br>\n- Use `Auto` to configure automatically. It uses the Thanos querier from OpenShift Cluster Monitoring.<br>\n- Use `Manual` for a manual setup.<br>",
                  "enum": [
                    "Manual",
                    "Auto"
                  ],
                  "type": "string"
                },
                "timeout": {
                  "description": "`timeout` is the read timeout for console plugin queries to Prometheus.\nA timeout of zero means no timeout.",
                  "type": "string"
                }
              },
              "type": "object"
            }
          },
          "type": "object"
        }
      },
      "type": "object"
    },
    "status": {
      "description": "`FlowCollectorStatus` defines the observed state of FlowCollector",
      "properties": {
        "components": {
          "description": "`components` reports the status of operator-managed components (agent, processor, plugin).",
          "properties": {
            "agent": {
              "description": "`agent` reports the status of the eBPF agent component.",
              "properties": {
                "desiredReplicas": {
                  "description": "`desiredReplicas` is the desired number of replicas (for Deployments) or nodes (for DaemonSets).",
                  "format": "int32",
                  "type": "integer"
                },
                "message": {
                  "description": "`message` is a human-readable description of the component's current state.",
                  "type": "string"
                },
                "podIssues": {
                  "description": "`podIssues` is a summary of unhealthy pod issues (e.g., \"3 pods CrashLoopBackOff: kafka connection refused\").",
                  "type": "string"
                },
                "readyReplicas": {
                  "description": "`readyReplicas` is the number of ready replicas (for Deployments) or up-to-date nodes (for DaemonSets).",
                  "format": "int32",
                  "type": "integer"
                },
                "reason": {
                  "description": "`reason` is a one-word CamelCase reason for the component's current state.",
                  "type": "string"
                },
                "state": {
                  "description": "`state` reports the overall health of the component.",
                  "enum": [
                    "Ready",
                    "InProgress",
                    "Failure",
                    "Degraded",
                    "Unknown",
                    "Unused"
                  ],
                  "type": "string"
                },
                "unhealthyPodCount": {
                  "description": "`unhealthyPodCount` is the number of pods in a degraded state (CrashLoopBackOff, OOMKilled, etc.).",
                  "format": "int32",
                  "type": "integer"
                }
              },
              "required": [
                "state"
              ],
              "type": "object"
            },
            "plugin": {
              "description": "`plugin` reports the status of the console plugin component.",
              "properties": {
                "desiredReplicas": {
                  "description": "`desiredReplicas` is the desired number of replicas (for Deployments) or nodes (for DaemonSets).",
                  "format": "int32",
                  "type": "integer"
                },
                "message": {
                  "description": "`message` is a human-readable description of the component's current state.",
                  "type": "string"
                },
                "podIssues": {
                  "description": "`podIssues` is a summary of unhealthy pod issues (e.g., \"3 pods CrashLoopBackOff: kafka connection refused\").",
                  "type": "string"
                },
                "readyReplicas": {
                  "description": "`readyReplicas` is the number of ready replicas (for Deployments) or up-to-date nodes (for DaemonSets).",
                  "format": "int32",
                  "type": "integer"
                },
                "reason": {
                  "description": "`reason` is a one-word CamelCase reason for the component's current state.",
                  "type": "string"
                },
                "state": {
                  "description": "`state` reports the overall health of the component.",
                  "enum": [
                    "Ready",
                    "InProgress",
                    "Failure",
                    "Degraded",
                    "Unknown",
                    "Unused"
                  ],
                  "type": "string"
                },
                "unhealthyPodCount": {
                  "description": "`unhealthyPodCount` is the number of pods in a degraded state (CrashLoopBackOff, OOMKilled, etc.).",
                  "format": "int32",
                  "type": "integer"
                }
              },
              "required": [
                "state"
              ],
              "type": "object"
            },
            "processor": {
              "description": "`processor` reports the status of the flowlogs-pipeline component.",
              "properties": {
                "desiredReplicas": {
                  "description": "`desiredReplicas` is the desired number of replicas (for Deployments) or nodes (for DaemonSets).",
                  "format": "int32",
                  "type": "integer"
                },
                "message": {
                  "description": "`message` is a human-readable description of the component's current state.",
                  "type": "string"
                },
                "podIssues": {
                  "description": "`podIssues` is a summary of unhealthy pod issues (e.g., \"3 pods CrashLoopBackOff: kafka connection refused\").",
                  "type": "string"
                },
                "readyReplicas": {
                  "description": "`readyReplicas` is the number of ready replicas (for Deployments) or up-to-date nodes (for DaemonSets).",
                  "format": "int32",
                  "type": "integer"
                },
                "reason": {
                  "description": "`reason` is a one-word CamelCase reason for the component's current state.",
                  "type": "string"
                },
                "state": {
                  "description": "`state` reports the overall health of the component.",
                  "enum": [
                    "Ready",
                    "InProgress",
                    "Failure",
                    "Degraded",
                    "Unknown",
                    "Unused"
                  ],
                  "type": "string"
                },
                "unhealthyPodCount": {
                  "description": "`unhealthyPodCount` is the number of pods in a degraded state (CrashLoopBackOff, OOMKilled, etc.).",
                  "format": "int32",
                  "type": "integer"
                }
              },
              "required": [
                "state"
              ],
              "type": "object"
            }
          },
          "type": "object"
        },
        "conditions": {
          "description": "`conditions` represents the latest available observations of an object's state",
          "items": {
            "description": "Condition contains details for one aspect of the current state of this API Resource.",
            "properties": {
              "lastTransitionTime": {
                "description": "lastTransitionTime is the last time the condition transitioned from one status to another.\nThis should be when the underlying condition changed.  If that is not known, then using the time when the API field changed is acceptable.",
                "format": "date-time",
                "type": "string"
              },
              "message": {
                "description": "message is a human readable message indicating details about the transition.\nThis may be an empty string.",
                "maxLength": 32768,
                "type": "string"
              },
              "observedGeneration": {
                "description": "observedGeneration represents the .metadata.generation that the condition was set based upon.\nFor instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date\nwith respect to the current state of the instance.",
                "format": "int64",
                "minimum": 0,
                "type": "integer"
              },
              "reason": {
                "description": "reason contains a programmatic identifier indicating the reason for the condition's last transition.\nProducers of specific condition types may define expected values and meanings for this field,\nand whether the values are considered a guaranteed API.\nThe value should be a CamelCase string.\nThis field may not be empty.",
                "maxLength": 1024,
                "minLength": 1,
                "pattern": "^[A-Za-z]([A-Za-z0-9_,:]*[A-Za-z0-9_])?$",
                "type": "string"
              },
              "status": {
                "description": "status of the condition, one of True, False, Unknown.",
                "enum": [
                  "True",
                  "False",
                  "Unknown"
                ],
                "type": "string"
              },
              "type": {
                "description": "type of condition in CamelCase or in foo.example.com/CamelCase.",
                "maxLength": 316,
                "pattern": "^([a-z0-9]([-a-z0-9]*[a-z0-9])?(\\.[a-z0-9]([-a-z0-9]*[a-z0-9])?)*/)?(([A-Za-z0-9][-A-Za-z0-9_.]*)?[A-Za-z0-9])$",
                "type": "string"
              }
            },
            "required": [
              "lastTransitionTime",
              "message",
              "reason",
              "status",
              "type"
            ],
            "type": "object"
          },
          "type": "array"
        },
        "integrations": {
          "description": "`integrations` reports the status of external integrations (Loki, monitoring, exporters).",
          "properties": {
            "exporters": {
              "description": "`exporters` reports the status of configured exporters.",
              "items": {
                "description": "`FlowCollectorExporterStatus` represents the status of a configured exporter.",
                "properties": {
                  "message": {
                    "description": "`message` is a human-readable description of the exporter's current state.",
                    "type": "string"
                  },
                  "name": {
                    "description": "`name` is a generated identifier for this exporter (e.g., \"kafka-export-0\"), derived from its type and position in spec.exporters.",
                    "type": "string"
                  },
                  "reason": {
                    "description": "`reason` is a one-word CamelCase reason for the exporter's current state.",
                    "type": "string"
                  },
                  "state": {
                    "description": "`state` reports the health of this exporter.",
                    "enum": [
                      "Ready",
                      "InProgress",
                      "Failure",
                      "Degraded",
                      "Unknown"
                    ],
                    "type": "string"
                  },
                  "type": {
                    "description": "`type` is the exporter type (Kafka, IPFIX, OpenTelemetry).",
                    "enum": [
                      "Kafka",
                      "IPFIX",
                      "OpenTelemetry"
                    ],
                    "type": "string"
                  }
                },
                "required": [
                  "name",
                  "state",
                  "type"
                ],
                "type": "object"
              },
              "type": "array"
            },
            "loki": {
              "description": "`loki` reports the status of the Loki integration.",
              "properties": {
                "desiredReplicas": {
                  "description": "`desiredReplicas` is the desired number of replicas (for Deployments) or nodes (for DaemonSets).",
                  "format": "int32",
                  "type": "integer"
                },
                "message": {
                  "description": "`message` is a human-readable description of the component's current state.",
                  "type": "string"
                },
                "podIssues": {
                  "description": "`podIssues` is a summary of unhealthy pod issues (e.g., \"3 pods CrashLoopBackOff: kafka connection refused\").",
                  "type": "string"
                },
                "readyReplicas": {
                  "description": "`readyReplicas` is the number of ready replicas (for Deployments) or up-to-date nodes (for DaemonSets).",
                  "format": "int32",
                  "type": "integer"
                },
                "reason": {
                  "description": "`reason` is a one-word CamelCase reason for the component's current state.",
                  "type": "string"
                },
                "state": {
                  "description": "`state` reports the overall health of the component.",
                  "enum": [
                    "Ready",
                    "InProgress",
                    "Failure",
                    "Degraded",
                    "Unknown",
                    "Unused"
                  ],
                  "type": "string"
                },
                "unhealthyPodCount": {
                  "description": "`unhealthyPodCount` is the number of pods in a degraded state (CrashLoopBackOff, OOMKilled, etc.).",
                  "format": "int32",
                  "type": "integer"
                }
              },
              "required": [
                "state"
              ],
              "type": "object"
            },
            "monitoring": {
              "description": "`monitoring` reports the status of monitoring (dashboards, ServiceMonitor, etc.).",
              "properties": {
                "desiredReplicas": {
                  "description": "`desiredReplicas` is the desired number of replicas (for Deployments) or nodes (for DaemonSets).",
                  "format": "int32",
                  "type": "integer"
                },
                "message": {
                  "description": "`message` is a human-readable description of the component's current state.",
                  "type": "string"
                },
                "podIssues": {
                  "description": "`podIssues` is a summary of unhealthy pod issues (e.g., \"3 pods CrashLoopBackOff: kafka connection refused\").",
                  "type": "string"
                },
                "readyReplicas": {
                  "description": "`readyReplicas` is the number of ready replicas (for Deployments) or up-to-date nodes (for DaemonSets).",
                  "format": "int32",
                  "type": "integer"
                },
                "reason": {
                  "description": "`reason` is a one-word CamelCase reason for the component's current state.",
                  "type": "string"
                },
                "state": {
                  "description": "`state` reports the overall health of the component.",
                  "enum": [
                    "Ready",
                    "InProgress",
                    "Failure",
                    "Degraded",
                    "Unknown",
                    "Unused"
                  ],
                  "type": "string"
                },
                "unhealthyPodCount": {
                  "description": "`unhealthyPodCount` is the number of pods in a degraded state (CrashLoopBackOff, OOMKilled, etc.).",
                  "format": "int32",
                  "type": "integer"
                }
              },
              "required": [
                "state"
              ],
              "type": "object"
            }
          },
          "type": "object"
        },
        "namespace": {
          "description": "Namespace where console plugin and flowlogs-pipeline have been deployed.\n\nDeprecated: annotations are used instead",
          "type": "string"
        },
        "profile": {
          "description": "`profile` reports how the configured profile in `spec.profile` is resolved:\nthe default values of the derived settings, and any effective overrides.",
          "properties": {
            "summary": {
              "description": "A human-readable summary of how the selected profile is resolved, showing effective values and overrides.",
              "type": "string"
            }
          },
          "type": "object"
        }
      },
      "required": [
        "conditions"
      ],
      "type": "object"
    }
  },
  "type": "object"
};

// flowCollectorSliceSchema is only used in tests or dev console
export const flowCollectorSliceSchema: RJSFSchema | any = {
  "description": "FlowCollectorSlice is the API allowing to decentralize some of the FlowCollector configuration per namespace tenant.",
  "properties": {
    "apiVersion": {
      "description": "APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources",
      "type": "string"
    },
    "kind": {
      "description": "Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds",
      "type": "string"
    },
    "metadata": {
      "type": "object"
    },
    "spec": {
      "description": "FlowCollectorSliceSpec defines the desired state of FlowCollectorSlice",
      "properties": {
        "sampling": {
          "description": "`sampling` is an optional sampling interval to apply to this slice. For example, a value of `50` means that 1 matching flow in 50 is sampled.",
          "format": "int32",
          "minimum": 0,
          "type": "integer"
        },
        "subnetLabels": {
          "description": "`subnetLabels` allows you to customize subnets and IPs labeling, such as to identify cluster external workloads or web services.\nExternal subnets must be labeled with the prefix `EXT:`, or not labeled at all, in order to work with default quick filters and some metrics examples provided.<br/>\nBeware that the subnet labels configured in FlowCollectorSlice are not limited to the flows of the related namespace: any flow\nin the whole cluster can be labeled using this configuration. However, subnet labels defined in the cluster-scoped FlowCollector take\nprecedence in case of conflicting rules.",
          "items": {
            "description": "SubnetLabel allows to label subnets and IPs, such as to identify cluster-external workloads or web services.",
            "properties": {
              "cidrs": {
                "description": "List of CIDRs, such as `[\"1.2.3.4/32\"]`.",
                "items": {
                  "type": "string"
                },
                "type": "array"
              },
              "name": {
                "description": "Label name, used to flag matching flows.\nExternal subnets must be labeled with the prefix `EXT:`, or not labeled at all, in order to work with default quick filters and some metrics examples provided.<br/>",
                "type": "string"
              }
            },
            "required": [
              "cidrs",
              "name"
            ],
            "type": "object"
          },
          "type": "array"
        }
      },
      "type": "object"
    },
    "status": {
      "description": "FlowCollectorSliceStatus defines the observed state of FlowCollectorSlice",
      "properties": {
        "conditions": {
          "description": "`conditions` represent the latest available observations of an object's state",
          "items": {
            "description": "Condition contains details for one aspect of the current state of this API Resource.",
            "properties": {
              "lastTransitionTime": {
                "description": "lastTransitionTime is the last time the condition transitioned from one status to another.\nThis should be when the underlying condition changed.  If that is not known, then using the time when the API field changed is acceptable.",
                "format": "date-time",
                "type": "string"
              },
              "message": {
                "description": "message is a human readable message indicating details about the transition.\nThis may be an empty string.",
                "maxLength": 32768,
                "type": "string"
              },
              "observedGeneration": {
                "description": "observedGeneration represents the .metadata.generation that the condition was set based upon.\nFor instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date\nwith respect to the current state of the instance.",
                "format": "int64",
                "minimum": 0,
                "type": "integer"
              },
              "reason": {
                "description": "reason contains a programmatic identifier indicating the reason for the condition's last transition.\nProducers of specific condition types may define expected values and meanings for this field,\nand whether the values are considered a guaranteed API.\nThe value should be a CamelCase string.\nThis field may not be empty.",
                "maxLength": 1024,
                "minLength": 1,
                "pattern": "^[A-Za-z]([A-Za-z0-9_,:]*[A-Za-z0-9_])?$",
                "type": "string"
              },
              "status": {
                "description": "status of the condition, one of True, False, Unknown.",
                "enum": [
                  "True",
                  "False",
                  "Unknown"
                ],
                "type": "string"
              },
              "type": {
                "description": "type of condition in CamelCase or in foo.example.com/CamelCase.",
                "maxLength": 316,
                "pattern": "^([a-z0-9]([-a-z0-9]*[a-z0-9])?(\\.[a-z0-9]([-a-z0-9]*[a-z0-9])?)*/)?(([A-Za-z0-9][-A-Za-z0-9_.]*)?[A-Za-z0-9])$",
                "type": "string"
              }
            },
            "required": [
              "lastTransitionTime",
              "message",
              "reason",
              "status",
              "type"
            ],
            "type": "object"
          },
          "type": "array"
        },
        "filterApplied": {
          "description": "Filter that is applied for flow collection",
          "type": "string"
        },
        "subnetLabelsConfigured": {
          "description": "Number of subnet labels configured",
          "type": "integer"
        }
      },
      "required": [
        "conditions"
      ],
      "type": "object"
    }
  },
  "type": "object"
};

// flowMetricSchema is only used in tests or dev console
export const flowMetricSchema: RJSFSchema | any = {
  "description": "FlowMetric is the API allowing to create custom metrics from the collected flow logs.",
  "properties": {
    "apiVersion": {
      "description": "APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources",
      "type": "string"
    },
    "kind": {
      "description": "Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds",
      "type": "string"
    },
    "metadata": {
      "type": "object"
    },
    "spec": {
      "description": "FlowMetricSpec defines the desired state of FlowMetric\nThe provided API allows you to customize these metrics according to your needs.<br>\nWhen adding new metrics or modifying existing labels, you must carefully monitor the memory\nusage of Prometheus workloads as this could potentially have a high impact. Cf https://rhobs-handbook.netlify.app/products/openshiftmonitoring/telemetry.md/#what-is-the-cardinality-of-a-metric<br>\nTo check the cardinality of all NetObserv metrics, run as `promql`: `count({__name__=~\"netobserv.*\"}) by (__name__)`.",
      "properties": {
        "buckets": {
          "description": "A list of buckets to use when `type` is \"Histogram\". The list must be parsable as floats. When not set, Prometheus default buckets are used.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "charts": {
          "description": "Charts configuration, for the OpenShift Console, in the Dashboards menu.",
          "items": {
            "description": "Configures charts / dashboard generation associated to a metric",
            "properties": {
              "dashboardName": {
                "default": "Main",
                "description": "Name of the containing dashboard. If this name does not refer to an existing dashboard, a new dashboard is created.",
                "type": "string"
              },
              "queries": {
                "description": "List of queries to be displayed on this chart. If `type` is `SingleStat` and multiple queries are provided,\nthis chart is automatically expanded in several panels (one per query).",
                "items": {
                  "description": "Configures PromQL queries",
                  "properties": {
                    "legend": {
                      "description": "The query legend that applies to each timeseries represented in this chart. When multiple timeseries are displayed, you should set a legend\nthat distinguishes each of them. It can be done with the following format: `{{ Label }}`. For example, if the `promQL` groups timeseries per\nlabel such as: `sum(rate($METRIC[2m])) by (Label1, Label2)`, you may write as the legend: `Label1={{ Label1 }}, Label2={{ Label2 }}`.",
                      "type": "string"
                    },
                    "promQL": {
                      "description": "The `promQL` query to be run against Prometheus. If the chart `type` is `SingleStat`, this query should only return\na single timeseries. For other types, a top 7 is displayed.\nYou can use `$METRIC` to refer to the metric defined in this resource. For example: `sum(rate($METRIC[2m]))`.\nTo learn more about `promQL`, refer to the Prometheus documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/",
                      "type": "string"
                    },
                    "top": {
                      "default": 7,
                      "description": "Top N series to display per timestamp. Does not apply to `SingleStat` chart type.",
                      "minimum": 1,
                      "type": "integer"
                    }
                  },
                  "required": [
                    "legend",
                    "promQL",
                    "top"
                  ],
                  "type": "object"
                },
                "type": "array"
              },
              "sectionName": {
                "description": "Name of the containing dashboard section. If this name does not refer to an existing section, a new section is created.\nIf `sectionName` is omitted or empty, the chart is placed in the global top section.",
                "type": "string"
              },
              "title": {
                "description": "Title of the chart.",
                "type": "string"
              },
              "type": {
                "description": "Type of the chart.",
                "enum": [
                  "SingleStat",
                  "Line",
                  "StackArea"
                ],
                "type": "string"
              },
              "unit": {
                "description": "Unit of this chart. Only a few units are currently supported. Leave empty to use generic number.",
                "enum": [
                  "bytes",
                  "seconds",
                  "Bps",
                  "pps",
                  "percent",
                  ""
                ],
                "type": "string"
              }
            },
            "required": [
              "dashboardName",
              "queries",
              "title",
              "type"
            ],
            "type": "object"
          },
          "type": "array"
        },
        "direction": {
          "default": "Any",
          "description": "Filter for ingress, egress or any direction flows.\nWhen set to `Ingress`, it is equivalent to adding the regular expression filter on `FlowDirection`: `0|2`.\nWhen set to `Egress`, it is equivalent to adding the regular expression filter on `FlowDirection`: `1|2`.",
          "enum": [
            "Any",
            "Egress",
            "Ingress"
          ],
          "type": "string"
        },
        "divider": {
          "description": "When nonzero, scale factor (divider) of the value. Metric value = Flow value / Divider.",
          "type": "string"
        },
        "filters": {
          "description": "`filters` is a list of fields and values used to restrict which flows are taken into account.\nRefer to the documentation for the list of available fields: https://docs.redhat.com/en/documentation/openshift_container_platform/latest/html/network_observability/json-flows-format-reference.",
          "items": {
            "properties": {
              "field": {
                "description": "Name of the field to filter on (for example: `SrcK8S_Namespace`).",
                "type": "string"
              },
              "matchType": {
                "default": "Equal",
                "description": "Type of matching to apply",
                "enum": [
                  "Equal",
                  "NotEqual",
                  "Presence",
                  "Absence",
                  "MatchRegex",
                  "NotMatchRegex"
                ],
                "type": "string"
              },
              "value": {
                "description": "Value to filter on. When `matchType` is `Equal` or `NotEqual`, you can use field injection with `$(SomeField)` to refer to any other field of the flow.",
                "type": "string"
              }
            },
            "required": [
              "field",
              "matchType"
            ],
            "type": "object"
          },
          "type": "array"
        },
        "flatten": {
          "description": "`flatten` is a list of array-type fields that must be flattened, such as Interfaces or NetworkEvents. Flattened fields generate one metric per item in that field.\nFor instance, when flattening `Interfaces` on a bytes counter, a flow having Interfaces [br-ex, ens5] increases one counter for `br-ex` and another for `ens5`.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "help": {
          "description": "Help text of the metric, as it appears in Prometheus.",
          "type": "string"
        },
        "labels": {
          "description": "`labels` is a list of fields that should be used as Prometheus labels, also known as dimensions (for example: `SrcK8S_Namespace`).\nFrom choosing labels results the level of granularity of this metric, and the available aggregations at query time.\nIt must be done carefully as it impacts the metric cardinality (cf https://rhobs-handbook.netlify.app/products/openshiftmonitoring/telemetry.md/#what-is-the-cardinality-of-a-metric).\nIn general, avoid setting very high cardinality labels such as IP or MAC addresses.\n\"SrcK8S_OwnerName\" or \"DstK8S_OwnerName\" should be preferred over \"SrcK8S_Name\" or \"DstK8S_Name\" as much as possible.\nRefer to the documentation for the list of available fields: https://docs.redhat.com/en/documentation/openshift_container_platform/latest/html/network_observability/json-flows-format-reference.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "metricName": {
          "description": "Name of the metric. In Prometheus, it is automatically prefixed with \"netobserv_\". Leave empty to generate the name based on the `FlowMetric` resource name.",
          "pattern": "^[a-zA-Z_][a-zA-Z0-9:_]*$|^$",
          "type": "string"
        },
        "remap": {
          "additionalProperties": {
            "pattern": "^[a-zA-Z_][a-zA-Z0-9_]*$",
            "type": "string"
          },
          "description": "Set the `remap` property to use different names for the generated metric labels than the flow fields. Use the origin flow fields as keys, and the desired label names as values.",
          "type": "object"
        },
        "type": {
          "description": "Metric type: \"Counter\", \"Histogram\" or \"Gauge\".\nUse \"Counter\" for any value that increases over time and on which you can compute a rate, such as Bytes or Packets.\nUse \"Histogram\" for any value that must be sampled independently, such as latencies.\nUse \"Gauge\" for other values that don't necessitate accuracy over time (gauges are sampled only every N seconds when Prometheus fetches the metric).",
          "enum": [
            "Counter",
            "Histogram",
            "Gauge"
          ],
          "type": "string"
        },
        "valueField": {
          "description": "`valueField` is the flow field that must be used as a value for this metric (for example: `Bytes`). This field must hold numeric values.\nLeave empty to count flows rather than a specific value per flow.\nRefer to the documentation for the list of available fields: https://docs.redhat.com/en/documentation/openshift_container_platform/latest/html/network_observability/json-flows-format-reference.",
          "type": "string"
        }
      },
      "required": [
        "type"
      ],
      "type": "object"
    },
    "status": {
      "description": "FlowMetricStatus defines the observed state of FlowMetric",
      "properties": {
        "conditions": {
          "description": "`conditions` represent the latest available observations of an object's state",
          "items": {
            "description": "Condition contains details for one aspect of the current state of this API Resource.",
            "properties": {
              "lastTransitionTime": {
                "description": "lastTransitionTime is the last time the condition transitioned from one status to another.\nThis should be when the underlying condition changed.  If that is not known, then using the time when the API field changed is acceptable.",
                "format": "date-time",
                "type": "string"
              },
              "message": {
                "description": "message is a human readable message indicating details about the transition.\nThis may be an empty string.",
                "maxLength": 32768,
                "type": "string"
              },
              "observedGeneration": {
                "description": "observedGeneration represents the .metadata.generation that the condition was set based upon.\nFor instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date\nwith respect to the current state of the instance.",
                "format": "int64",
                "minimum": 0,
                "type": "integer"
              },
              "reason": {
                "description": "reason contains a programmatic identifier indicating the reason for the condition's last transition.\nProducers of specific condition types may define expected values and meanings for this field,\nand whether the values are considered a guaranteed API.\nThe value should be a CamelCase string.\nThis field may not be empty.",
                "maxLength": 1024,
                "minLength": 1,
                "pattern": "^[A-Za-z]([A-Za-z0-9_,:]*[A-Za-z0-9_])?$",
                "type": "string"
              },
              "status": {
                "description": "status of the condition, one of True, False, Unknown.",
                "enum": [
                  "True",
                  "False",
                  "Unknown"
                ],
                "type": "string"
              },
              "type": {
                "description": "type of condition in CamelCase or in foo.example.com/CamelCase.",
                "maxLength": 316,
                "pattern": "^([a-z0-9]([-a-z0-9]*[a-z0-9])?(\\.[a-z0-9]([-a-z0-9]*[a-z0-9])?)*/)?(([A-Za-z0-9][-A-Za-z0-9_.]*)?[A-Za-z0-9])$",
                "type": "string"
              }
            },
            "required": [
              "lastTransitionTime",
              "message",
              "reason",
              "status",
              "type"
            ],
            "type": "object"
          },
          "type": "array"
        },
        "prometheusName": {
          "description": "Metric name, including prefix, as it appears in Prometheus",
          "type": "string"
        }
      },
      "required": [
        "conditions"
      ],
      "type": "object"
    }
  },
  "type": "object"
};
