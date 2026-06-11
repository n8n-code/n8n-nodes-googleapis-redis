import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Redis Projects Locations Operations Delete",
					"value": "Redis Projects Locations Operations Delete",
					"action": "Redis Projects Locations Operations Delete",
					"description": "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Redis Projects Locations Operations Get",
					"value": "Redis Projects Locations Operations Get",
					"action": "Redis Projects Locations Operations Get",
					"description": "Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Redis Projects Locations Instances Patch",
					"value": "Redis Projects Locations Instances Patch",
					"action": "Redis Projects Locations Instances Patch",
					"description": "Updates the metadata and configuration of a specific Redis instance. Completed longrunning.Operation will contain the new instance object in the response field. The returned operation is automatically deleted after a few hours, so there is no need to call DeleteOperation.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Redis Projects Locations Instances Get Auth String",
					"value": "Redis Projects Locations Instances Get Auth String",
					"action": "Redis Projects Locations Instances Get Auth String",
					"description": "Gets the AUTH string for a Redis instance. If AUTH is not enabled for the instance the response will be empty. This information is not included in the details returned to GetInstance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}/authString"
						}
					}
				},
				{
					"name": "Redis Projects Locations List",
					"value": "Redis Projects Locations List",
					"action": "Redis Projects Locations List",
					"description": "Lists information about the supported locations for this service.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}/locations"
						}
					}
				},
				{
					"name": "Redis Projects Locations Operations List",
					"value": "Redis Projects Locations Operations List",
					"action": "Redis Projects Locations Operations List",
					"description": "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}/operations"
						}
					}
				},
				{
					"name": "Redis Projects Locations Operations Cancel",
					"value": "Redis Projects Locations Operations Cancel",
					"action": "Redis Projects Locations Operations Cancel",
					"description": "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"name\"]}}:cancel"
						}
					}
				},
				{
					"name": "Redis Projects Locations Instances Export",
					"value": "Redis Projects Locations Instances Export",
					"action": "Redis Projects Locations Instances Export",
					"description": "Export Redis instance data into a Redis RDB format file in Cloud Storage. Redis will continue serving during this operation. The returned operation is automatically deleted after a few hours, so there is no need to call DeleteOperation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"name\"]}}:export"
						}
					}
				},
				{
					"name": "Redis Projects Locations Instances Failover",
					"value": "Redis Projects Locations Instances Failover",
					"action": "Redis Projects Locations Instances Failover",
					"description": "Initiates a failover of the primary node to current replica node for a specific STANDARD tier Cloud Memorystore for Redis instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"name\"]}}:failover"
						}
					}
				},
				{
					"name": "Redis Projects Locations Instances Import",
					"value": "Redis Projects Locations Instances Import",
					"action": "Redis Projects Locations Instances Import",
					"description": "Import a Redis RDB snapshot file from Cloud Storage into a Redis instance. Redis may stop serving during this operation. Instance state will be IMPORTING for entire operation. When complete, the instance will contain only data from the imported file. The returned operation is automatically deleted after a few hours, so there is no need to call DeleteOperation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"name\"]}}:import"
						}
					}
				},
				{
					"name": "Redis Projects Locations Instances Reschedule Maintenance",
					"value": "Redis Projects Locations Instances Reschedule Maintenance",
					"action": "Redis Projects Locations Instances Reschedule Maintenance",
					"description": "Reschedule maintenance for a given instance in a given project and location.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"name\"]}}:rescheduleMaintenance"
						}
					}
				},
				{
					"name": "Redis Projects Locations Instances Upgrade",
					"value": "Redis Projects Locations Instances Upgrade",
					"action": "Redis Projects Locations Instances Upgrade",
					"description": "Upgrades Redis instance to the newer Redis version specified in the request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"name\"]}}:upgrade"
						}
					}
				},
				{
					"name": "Redis Projects Locations Instances List",
					"value": "Redis Projects Locations Instances List",
					"action": "Redis Projects Locations Instances List",
					"description": "Lists all Redis instances owned by a project in either the specified location (region) or all locations. The location should have the following format: * `projects/{project_id}/locations/{location_id}` If `location_id` is specified as `-` (wildcard), then all regions available to the project are queried, and the results are aggregated.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/instances"
						}
					}
				},
				{
					"name": "Redis Projects Locations Instances Create",
					"value": "Redis Projects Locations Instances Create",
					"action": "Redis Projects Locations Instances Create",
					"description": "Creates a Redis instance based on the specified tier and memory size. By default, the instance is accessible from the project's [default network](https://cloud.google.com/vpc/docs/vpc). The creation is executed asynchronously and callers may check the returned operation to track its progress. Once the operation is completed the Redis instance will be fully functional. Completed longrunning.Operation will contain the new instance object in the response field. The returned operation is automatically deleted after a few hours, so there is no need to call DeleteOperation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/instances"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Operations Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation resource to be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Operations Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Operations Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Operations Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Redis instances are managed and addressed at regional level so location_id here refers to a GCP region; however, users may choose which specific zone (or collection of zones for cross-zone instances) an instance should be provisioned in. Refer to location_id and alternative_location_id fields for more details.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"description": "Required. Mask of fields to update. At least one path must be supplied in this field. The elements of the repeated paths field may only include these fields from Instance: * `displayName` * `labels` * `memorySizeGb` * `redisConfig` * `replica_count`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateMask",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Alternative Location ID",
			"name": "alternativeLocationId",
			"type": "string",
			"default": "",
			"description": "Optional. If specified, at least one node will be provisioned in this zone in addition to the zone specified in location_id. Only applicable to standard tier. If provided, it must be a different zone from the one provided in [location_id]. Additional nodes beyond the first 2 will be placed in zones selected by the service.",
			"routing": {
				"send": {
					"property": "alternativeLocationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Auth Enabled",
			"name": "authEnabled",
			"type": "boolean",
			"default": true,
			"description": "Optional. Indicates whether OSS Redis AUTH is enabled for the instance. If set to \"true\" AUTH is enabled on the instance. Default value is \"false\" meaning AUTH is disabled.",
			"routing": {
				"send": {
					"property": "authEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Authorized Network",
			"name": "authorizedNetwork",
			"type": "string",
			"default": "",
			"description": "Optional. The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.",
			"routing": {
				"send": {
					"property": "authorizedNetwork",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Available Maintenance Versions",
			"name": "availableMaintenanceVersions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Optional. The available maintenance versions that an instance could update to.",
			"routing": {
				"send": {
					"property": "availableMaintenanceVersions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Connect Mode",
			"name": "connectMode",
			"type": "options",
			"default": "CONNECT_MODE_UNSPECIFIED",
			"description": "Optional. The network connect mode of the Redis instance. If not provided, the connect mode defaults to DIRECT_PEERING.",
			"options": [
				{
					"name": "CONNECT MODE UNSPECIFIED",
					"value": "CONNECT_MODE_UNSPECIFIED"
				},
				{
					"name": "DIRECT PEERING",
					"value": "DIRECT_PEERING"
				},
				{
					"name": "PRIVATE SERVICE ACCESS",
					"value": "PRIVATE_SERVICE_ACCESS"
				}
			],
			"routing": {
				"send": {
					"property": "connectMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the instance was created.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Current Location ID",
			"name": "currentLocationId",
			"type": "string",
			"default": "",
			"description": "Output only. The current zone where the Redis primary node is located. In basic tier, this will always be the same as [location_id]. In standard tier, this can be the zone of any node in the instance.",
			"routing": {
				"send": {
					"property": "currentLocationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Customer Managed Key",
			"name": "customerManagedKey",
			"type": "string",
			"default": "",
			"description": "Optional. The KMS key reference that the customer provides when trying to create the instance.",
			"routing": {
				"send": {
					"property": "customerManagedKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "An arbitrary and optional user-provided name for the instance.",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Host",
			"name": "host",
			"type": "string",
			"default": "",
			"description": "Output only. Hostname or IP address of the exposed Redis endpoint used by clients to connect to the service.",
			"routing": {
				"send": {
					"property": "host",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "Resource labels to represent user provided metadata",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Location ID",
			"name": "locationId",
			"type": "string",
			"default": "",
			"description": "Optional. The zone where the instance will be provisioned. If not provided, the service will choose a zone from the specified region for the instance. For standard tier, additional nodes will be added across multiple zones for protection against zonal failures. If specified, at least one node will be provisioned in this zone.",
			"routing": {
				"send": {
					"property": "locationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Maintenance Policy",
			"name": "maintenancePolicy",
			"type": "json",
			"default": "{\n  \"weeklyMaintenanceWindow\": [\n    {\n      \"startTime\": {}\n    }\n  ]\n}",
			"description": "Maintenance policy for an instance.",
			"routing": {
				"send": {
					"property": "maintenancePolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Maintenance Schedule",
			"name": "maintenanceSchedule",
			"type": "json",
			"default": "{}",
			"description": "Upcoming maintenance schedule. If no maintenance is scheduled, fields are not populated.",
			"routing": {
				"send": {
					"property": "maintenanceSchedule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Maintenance Version",
			"name": "maintenanceVersion",
			"type": "string",
			"default": "",
			"description": "Optional. The self service update maintenance version. The version is date based such as \"20210712_00_00\".",
			"routing": {
				"send": {
					"property": "maintenanceVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Memory Size Gb",
			"name": "memorySizeGb",
			"type": "number",
			"default": 0,
			"description": "Required. Redis memory size in GiB.",
			"routing": {
				"send": {
					"property": "memorySizeGb",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Redis instances are managed and addressed at regional level so location_id here refers to a GCP region; however, users may choose which specific zone (or collection of zones for cross-zone instances) an instance should be provisioned in. Refer to location_id and alternative_location_id fields for more details.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Nodes",
			"name": "nodes",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Output only. Info per node.",
			"routing": {
				"send": {
					"property": "nodes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Persistence Config",
			"name": "persistenceConfig",
			"type": "json",
			"default": "{}",
			"description": "Configuration of the persistence functionality.",
			"routing": {
				"send": {
					"property": "persistenceConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Persistence Iam Identity",
			"name": "persistenceIamIdentity",
			"type": "string",
			"default": "",
			"description": "Output only. Cloud IAM identity used by import / export operations to transfer data to/from Cloud Storage. Format is \"serviceAccount:\". The value may change over time for a given instance so should be checked before each import/export operation.",
			"routing": {
				"send": {
					"property": "persistenceIamIdentity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"type": "number",
			"default": 0,
			"description": "Output only. The port number of the exposed Redis endpoint.",
			"routing": {
				"send": {
					"property": "port",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Read Endpoint",
			"name": "readEndpoint",
			"type": "string",
			"default": "",
			"description": "Output only. Hostname or IP address of the exposed readonly Redis endpoint. Standard tier only. Targets all healthy replica nodes in instance. Replication is asynchronous and replica nodes will exhibit some lag behind the primary. Write requests must target 'host'.",
			"routing": {
				"send": {
					"property": "readEndpoint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Read Endpoint Port",
			"name": "readEndpointPort",
			"type": "number",
			"default": 0,
			"description": "Output only. The port number of the exposed readonly redis endpoint. Standard tier only. Write requests should target 'port'.",
			"routing": {
				"send": {
					"property": "readEndpointPort",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Read Replicas Mode",
			"name": "readReplicasMode",
			"type": "options",
			"default": "READ_REPLICAS_MODE_UNSPECIFIED",
			"description": "Optional. Read replicas mode for the instance. Defaults to READ_REPLICAS_DISABLED.",
			"options": [
				{
					"name": "READ REPLICAS MODE UNSPECIFIED",
					"value": "READ_REPLICAS_MODE_UNSPECIFIED"
				},
				{
					"name": "READ REPLICAS DISABLED",
					"value": "READ_REPLICAS_DISABLED"
				},
				{
					"name": "READ REPLICAS ENABLED",
					"value": "READ_REPLICAS_ENABLED"
				}
			],
			"routing": {
				"send": {
					"property": "readReplicasMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Redis Configs",
			"name": "redisConfigs",
			"type": "json",
			"default": "{}",
			"description": "Optional. Redis configuration parameters, according to http://redis.io/topics/config. Currently, the only supported parameters are: Redis version 3.2 and newer: * maxmemory-policy * notify-keyspace-events Redis version 4.0 and newer: * activedefrag * lfu-decay-time * lfu-log-factor * maxmemory-gb Redis version 5.0 and newer: * stream-node-max-bytes * stream-node-max-entries",
			"routing": {
				"send": {
					"property": "redisConfigs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Redis Version",
			"name": "redisVersion",
			"type": "string",
			"default": "",
			"description": "Optional. The version of Redis software. If not provided, latest supported version will be used. Currently, the supported values are: * `REDIS_3_2` for Redis 3.2 compatibility * `REDIS_4_0` for Redis 4.0 compatibility (default) * `REDIS_5_0` for Redis 5.0 compatibility * `REDIS_6_X` for Redis 6.x compatibility",
			"routing": {
				"send": {
					"property": "redisVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Replica Count",
			"name": "replicaCount",
			"type": "number",
			"default": 0,
			"description": "Optional. The number of replica nodes. The valid range for the Standard Tier with read replicas enabled is [1-5] and defaults to 2. If read replicas are not enabled for a Standard Tier instance, the only valid value is 1 and the default is 1. The valid value for basic tier is 0 and the default is also 0.",
			"routing": {
				"send": {
					"property": "replicaCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Reserved Ip Range",
			"name": "reservedIpRange",
			"type": "string",
			"default": "",
			"description": "Optional. For DIRECT_PEERING mode, the CIDR range of internal addresses that are reserved for this instance. Range must be unique and non-overlapping with existing subnets in an authorized network. For PRIVATE_SERVICE_ACCESS mode, the name of one allocated IP address ranges associated with this private service access connection. If not provided, the service will choose an unused /29 block, for example, 10.0.0.0/29 or 192.168.0.0/29. For READ_REPLICAS_ENABLED the default block size is /28.",
			"routing": {
				"send": {
					"property": "reservedIpRange",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Secondary Ip Range",
			"name": "secondaryIpRange",
			"type": "string",
			"default": "",
			"description": "Optional. Additional IP range for node placement. Required when enabling read replicas on an existing instance. For DIRECT_PEERING mode value must be a CIDR range of size /28, or \"auto\". For PRIVATE_SERVICE_ACCESS mode value must be the name of an allocated address range associated with the private service access connection, or \"auto\".",
			"routing": {
				"send": {
					"property": "secondaryIpRange",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Server Ca Certs",
			"name": "serverCaCerts",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Output only. List of server CA certificates for the instance.",
			"routing": {
				"send": {
					"property": "serverCaCerts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. The current state of this instance.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "CREATING",
					"value": "CREATING"
				},
				{
					"name": "READY",
					"value": "READY"
				},
				{
					"name": "UPDATING",
					"value": "UPDATING"
				},
				{
					"name": "DELETING",
					"value": "DELETING"
				},
				{
					"name": "REPAIRING",
					"value": "REPAIRING"
				},
				{
					"name": "MAINTENANCE",
					"value": "MAINTENANCE"
				},
				{
					"name": "IMPORTING",
					"value": "IMPORTING"
				},
				{
					"name": "FAILING OVER",
					"value": "FAILING_OVER"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Status Message",
			"name": "statusMessage",
			"type": "string",
			"default": "",
			"description": "Output only. Additional information about the current status of this instance, if available.",
			"routing": {
				"send": {
					"property": "statusMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Suspension Reasons",
			"name": "suspensionReasons",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Optional. reasons that causes instance in \"SUSPENDED\" state.",
			"routing": {
				"send": {
					"property": "suspensionReasons",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Tier",
			"name": "tier",
			"type": "options",
			"default": "TIER_UNSPECIFIED",
			"description": "Required. The service tier of the instance.",
			"options": [
				{
					"name": "TIER UNSPECIFIED",
					"value": "TIER_UNSPECIFIED"
				},
				{
					"name": "BASIC",
					"value": "BASIC"
				},
				{
					"name": "STANDARD HA",
					"value": "STANDARD_HA"
				}
			],
			"routing": {
				"send": {
					"property": "tier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Transit Encryption Mode",
			"name": "transitEncryptionMode",
			"type": "options",
			"default": "TRANSIT_ENCRYPTION_MODE_UNSPECIFIED",
			"description": "Optional. The TLS mode of the Redis instance. If not provided, TLS is disabled for the instance.",
			"options": [
				{
					"name": "TRANSIT ENCRYPTION MODE UNSPECIFIED",
					"value": "TRANSIT_ENCRYPTION_MODE_UNSPECIFIED"
				},
				{
					"name": "SERVER AUTHENTICATION",
					"value": "SERVER_AUTHENTICATION"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				}
			],
			"routing": {
				"send": {
					"property": "transitEncryptionMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}/authString",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Get Auth String"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Redis instance resource name using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` where `location_id` refers to a GCP region.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Get Auth String"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}/locations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The resource that owns the locations collection, if applicable.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "A filter to narrow down results to a preferred subset. The filtering language accepts strings like `\"displayName=tokyo\"`, and is documented in more detail in [AIP-160](https://google.aip.dev/160).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of results to return. If not set, the service selects a default.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A page token received from the `next_page_token` field in the response. Send that page token to receive the subsequent page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}/operations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation's parent resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "The standard list filter.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The standard list page size.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "The standard list page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{name}:cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Operations Cancel"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation resource to be cancelled.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Operations Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{name}:export",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Export"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Redis instance resource name using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` where `location_id` refers to a GCP region.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Export"
					]
				}
			}
		},
		{
			"displayName": "Output Config",
			"name": "outputConfig",
			"type": "json",
			"default": "{\n  \"gcsDestination\": {}\n}",
			"description": "The output content",
			"routing": {
				"send": {
					"property": "outputConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Export"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{name}:failover",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Failover"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Redis instance resource name using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` where `location_id` refers to a GCP region.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Failover"
					]
				}
			}
		},
		{
			"displayName": "Data Protection Mode",
			"name": "dataProtectionMode",
			"type": "options",
			"default": "DATA_PROTECTION_MODE_UNSPECIFIED",
			"description": "Optional. Available data protection modes that the user can choose. If it's unspecified, data protection mode will be LIMITED_DATA_LOSS by default.",
			"options": [
				{
					"name": "DATA PROTECTION MODE UNSPECIFIED",
					"value": "DATA_PROTECTION_MODE_UNSPECIFIED"
				},
				{
					"name": "LIMITED DATA LOSS",
					"value": "LIMITED_DATA_LOSS"
				},
				{
					"name": "FORCE DATA LOSS",
					"value": "FORCE_DATA_LOSS"
				}
			],
			"routing": {
				"send": {
					"property": "dataProtectionMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Failover"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{name}:import",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Import"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Redis instance resource name using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` where `location_id` refers to a GCP region.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Import"
					]
				}
			}
		},
		{
			"displayName": "Input Config",
			"name": "inputConfig",
			"type": "json",
			"default": "{\n  \"gcsSource\": {}\n}",
			"description": "The input content",
			"routing": {
				"send": {
					"property": "inputConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Import"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{name}:rescheduleMaintenance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Reschedule Maintenance"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Redis instance resource name using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` where `location_id` refers to a GCP region.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Reschedule Maintenance"
					]
				}
			}
		},
		{
			"displayName": "Reschedule Type",
			"name": "rescheduleType",
			"type": "options",
			"default": "RESCHEDULE_TYPE_UNSPECIFIED",
			"description": "Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.",
			"options": [
				{
					"name": "RESCHEDULE TYPE UNSPECIFIED",
					"value": "RESCHEDULE_TYPE_UNSPECIFIED"
				},
				{
					"name": "IMMEDIATE",
					"value": "IMMEDIATE"
				},
				{
					"name": "NEXT AVAILABLE WINDOW",
					"value": "NEXT_AVAILABLE_WINDOW"
				},
				{
					"name": "SPECIFIC TIME",
					"value": "SPECIFIC_TIME"
				}
			],
			"routing": {
				"send": {
					"property": "rescheduleType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Reschedule Maintenance"
					]
				}
			}
		},
		{
			"displayName": "Schedule Time",
			"name": "scheduleTime",
			"type": "string",
			"default": "",
			"description": "Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.",
			"routing": {
				"send": {
					"property": "scheduleTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Reschedule Maintenance"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{name}:upgrade",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Upgrade"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Redis instance resource name using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` where `location_id` refers to a GCP region.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Upgrade"
					]
				}
			}
		},
		{
			"displayName": "Redis Version",
			"name": "redisVersion",
			"type": "string",
			"default": "",
			"description": "Required. Specifies the target version of Redis software to upgrade to.",
			"routing": {
				"send": {
					"property": "redisVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Upgrade"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/instances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The resource name of the instance location using the form: `projects/{project_id}/locations/{location_id}` where `location_id` refers to a GCP region.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of items to return. If not specified, a default value of 1000 will be used by the service. Regardless of the page_size value, the response may include a partial list and a caller should only rely on response's `next_page_token` to determine if there are more instances left to be queried.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "The `next_page_token` value returned from a previous ListInstances request, if any.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/instances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The resource name of the instance location using the form: `projects/{project_id}/locations/{location_id}` where `location_id` refers to a GCP region.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "instanceId",
			"description": "Required. The logical name of the Redis instance in the customer project with the following restrictions: * Must contain only lowercase letters, numbers, and hyphens. * Must start with a letter. * Must be between 1-40 characters. * Must end with a number or a letter. * Must be unique within the customer project / location",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "instanceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Alternative Location ID",
			"name": "alternativeLocationId",
			"type": "string",
			"default": "",
			"description": "Optional. If specified, at least one node will be provisioned in this zone in addition to the zone specified in location_id. Only applicable to standard tier. If provided, it must be a different zone from the one provided in [location_id]. Additional nodes beyond the first 2 will be placed in zones selected by the service.",
			"routing": {
				"send": {
					"property": "alternativeLocationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Auth Enabled",
			"name": "authEnabled",
			"type": "boolean",
			"default": true,
			"description": "Optional. Indicates whether OSS Redis AUTH is enabled for the instance. If set to \"true\" AUTH is enabled on the instance. Default value is \"false\" meaning AUTH is disabled.",
			"routing": {
				"send": {
					"property": "authEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Authorized Network",
			"name": "authorizedNetwork",
			"type": "string",
			"default": "",
			"description": "Optional. The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.",
			"routing": {
				"send": {
					"property": "authorizedNetwork",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Available Maintenance Versions",
			"name": "availableMaintenanceVersions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Optional. The available maintenance versions that an instance could update to.",
			"routing": {
				"send": {
					"property": "availableMaintenanceVersions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Connect Mode",
			"name": "connectMode",
			"type": "options",
			"default": "CONNECT_MODE_UNSPECIFIED",
			"description": "Optional. The network connect mode of the Redis instance. If not provided, the connect mode defaults to DIRECT_PEERING.",
			"options": [
				{
					"name": "CONNECT MODE UNSPECIFIED",
					"value": "CONNECT_MODE_UNSPECIFIED"
				},
				{
					"name": "DIRECT PEERING",
					"value": "DIRECT_PEERING"
				},
				{
					"name": "PRIVATE SERVICE ACCESS",
					"value": "PRIVATE_SERVICE_ACCESS"
				}
			],
			"routing": {
				"send": {
					"property": "connectMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the instance was created.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Current Location ID",
			"name": "currentLocationId",
			"type": "string",
			"default": "",
			"description": "Output only. The current zone where the Redis primary node is located. In basic tier, this will always be the same as [location_id]. In standard tier, this can be the zone of any node in the instance.",
			"routing": {
				"send": {
					"property": "currentLocationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Customer Managed Key",
			"name": "customerManagedKey",
			"type": "string",
			"default": "",
			"description": "Optional. The KMS key reference that the customer provides when trying to create the instance.",
			"routing": {
				"send": {
					"property": "customerManagedKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "An arbitrary and optional user-provided name for the instance.",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Host",
			"name": "host",
			"type": "string",
			"default": "",
			"description": "Output only. Hostname or IP address of the exposed Redis endpoint used by clients to connect to the service.",
			"routing": {
				"send": {
					"property": "host",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "Resource labels to represent user provided metadata",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Location ID",
			"name": "locationId",
			"type": "string",
			"default": "",
			"description": "Optional. The zone where the instance will be provisioned. If not provided, the service will choose a zone from the specified region for the instance. For standard tier, additional nodes will be added across multiple zones for protection against zonal failures. If specified, at least one node will be provisioned in this zone.",
			"routing": {
				"send": {
					"property": "locationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Maintenance Policy",
			"name": "maintenancePolicy",
			"type": "json",
			"default": "{\n  \"weeklyMaintenanceWindow\": [\n    {\n      \"startTime\": {}\n    }\n  ]\n}",
			"description": "Maintenance policy for an instance.",
			"routing": {
				"send": {
					"property": "maintenancePolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Maintenance Schedule",
			"name": "maintenanceSchedule",
			"type": "json",
			"default": "{}",
			"description": "Upcoming maintenance schedule. If no maintenance is scheduled, fields are not populated.",
			"routing": {
				"send": {
					"property": "maintenanceSchedule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Maintenance Version",
			"name": "maintenanceVersion",
			"type": "string",
			"default": "",
			"description": "Optional. The self service update maintenance version. The version is date based such as \"20210712_00_00\".",
			"routing": {
				"send": {
					"property": "maintenanceVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Memory Size Gb",
			"name": "memorySizeGb",
			"type": "number",
			"default": 0,
			"description": "Required. Redis memory size in GiB.",
			"routing": {
				"send": {
					"property": "memorySizeGb",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Redis instances are managed and addressed at regional level so location_id here refers to a GCP region; however, users may choose which specific zone (or collection of zones for cross-zone instances) an instance should be provisioned in. Refer to location_id and alternative_location_id fields for more details.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Nodes",
			"name": "nodes",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Output only. Info per node.",
			"routing": {
				"send": {
					"property": "nodes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Persistence Config",
			"name": "persistenceConfig",
			"type": "json",
			"default": "{}",
			"description": "Configuration of the persistence functionality.",
			"routing": {
				"send": {
					"property": "persistenceConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Persistence Iam Identity",
			"name": "persistenceIamIdentity",
			"type": "string",
			"default": "",
			"description": "Output only. Cloud IAM identity used by import / export operations to transfer data to/from Cloud Storage. Format is \"serviceAccount:\". The value may change over time for a given instance so should be checked before each import/export operation.",
			"routing": {
				"send": {
					"property": "persistenceIamIdentity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"type": "number",
			"default": 0,
			"description": "Output only. The port number of the exposed Redis endpoint.",
			"routing": {
				"send": {
					"property": "port",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Read Endpoint",
			"name": "readEndpoint",
			"type": "string",
			"default": "",
			"description": "Output only. Hostname or IP address of the exposed readonly Redis endpoint. Standard tier only. Targets all healthy replica nodes in instance. Replication is asynchronous and replica nodes will exhibit some lag behind the primary. Write requests must target 'host'.",
			"routing": {
				"send": {
					"property": "readEndpoint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Read Endpoint Port",
			"name": "readEndpointPort",
			"type": "number",
			"default": 0,
			"description": "Output only. The port number of the exposed readonly redis endpoint. Standard tier only. Write requests should target 'port'.",
			"routing": {
				"send": {
					"property": "readEndpointPort",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Read Replicas Mode",
			"name": "readReplicasMode",
			"type": "options",
			"default": "READ_REPLICAS_MODE_UNSPECIFIED",
			"description": "Optional. Read replicas mode for the instance. Defaults to READ_REPLICAS_DISABLED.",
			"options": [
				{
					"name": "READ REPLICAS MODE UNSPECIFIED",
					"value": "READ_REPLICAS_MODE_UNSPECIFIED"
				},
				{
					"name": "READ REPLICAS DISABLED",
					"value": "READ_REPLICAS_DISABLED"
				},
				{
					"name": "READ REPLICAS ENABLED",
					"value": "READ_REPLICAS_ENABLED"
				}
			],
			"routing": {
				"send": {
					"property": "readReplicasMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Redis Configs",
			"name": "redisConfigs",
			"type": "json",
			"default": "{}",
			"description": "Optional. Redis configuration parameters, according to http://redis.io/topics/config. Currently, the only supported parameters are: Redis version 3.2 and newer: * maxmemory-policy * notify-keyspace-events Redis version 4.0 and newer: * activedefrag * lfu-decay-time * lfu-log-factor * maxmemory-gb Redis version 5.0 and newer: * stream-node-max-bytes * stream-node-max-entries",
			"routing": {
				"send": {
					"property": "redisConfigs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Redis Version",
			"name": "redisVersion",
			"type": "string",
			"default": "",
			"description": "Optional. The version of Redis software. If not provided, latest supported version will be used. Currently, the supported values are: * `REDIS_3_2` for Redis 3.2 compatibility * `REDIS_4_0` for Redis 4.0 compatibility (default) * `REDIS_5_0` for Redis 5.0 compatibility * `REDIS_6_X` for Redis 6.x compatibility",
			"routing": {
				"send": {
					"property": "redisVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Replica Count",
			"name": "replicaCount",
			"type": "number",
			"default": 0,
			"description": "Optional. The number of replica nodes. The valid range for the Standard Tier with read replicas enabled is [1-5] and defaults to 2. If read replicas are not enabled for a Standard Tier instance, the only valid value is 1 and the default is 1. The valid value for basic tier is 0 and the default is also 0.",
			"routing": {
				"send": {
					"property": "replicaCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Reserved Ip Range",
			"name": "reservedIpRange",
			"type": "string",
			"default": "",
			"description": "Optional. For DIRECT_PEERING mode, the CIDR range of internal addresses that are reserved for this instance. Range must be unique and non-overlapping with existing subnets in an authorized network. For PRIVATE_SERVICE_ACCESS mode, the name of one allocated IP address ranges associated with this private service access connection. If not provided, the service will choose an unused /29 block, for example, 10.0.0.0/29 or 192.168.0.0/29. For READ_REPLICAS_ENABLED the default block size is /28.",
			"routing": {
				"send": {
					"property": "reservedIpRange",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Secondary Ip Range",
			"name": "secondaryIpRange",
			"type": "string",
			"default": "",
			"description": "Optional. Additional IP range for node placement. Required when enabling read replicas on an existing instance. For DIRECT_PEERING mode value must be a CIDR range of size /28, or \"auto\". For PRIVATE_SERVICE_ACCESS mode value must be the name of an allocated address range associated with the private service access connection, or \"auto\".",
			"routing": {
				"send": {
					"property": "secondaryIpRange",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Server Ca Certs",
			"name": "serverCaCerts",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Output only. List of server CA certificates for the instance.",
			"routing": {
				"send": {
					"property": "serverCaCerts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. The current state of this instance.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "CREATING",
					"value": "CREATING"
				},
				{
					"name": "READY",
					"value": "READY"
				},
				{
					"name": "UPDATING",
					"value": "UPDATING"
				},
				{
					"name": "DELETING",
					"value": "DELETING"
				},
				{
					"name": "REPAIRING",
					"value": "REPAIRING"
				},
				{
					"name": "MAINTENANCE",
					"value": "MAINTENANCE"
				},
				{
					"name": "IMPORTING",
					"value": "IMPORTING"
				},
				{
					"name": "FAILING OVER",
					"value": "FAILING_OVER"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Status Message",
			"name": "statusMessage",
			"type": "string",
			"default": "",
			"description": "Output only. Additional information about the current status of this instance, if available.",
			"routing": {
				"send": {
					"property": "statusMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Suspension Reasons",
			"name": "suspensionReasons",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Optional. reasons that causes instance in \"SUSPENDED\" state.",
			"routing": {
				"send": {
					"property": "suspensionReasons",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Tier",
			"name": "tier",
			"type": "options",
			"default": "TIER_UNSPECIFIED",
			"description": "Required. The service tier of the instance.",
			"options": [
				{
					"name": "TIER UNSPECIFIED",
					"value": "TIER_UNSPECIFIED"
				},
				{
					"name": "BASIC",
					"value": "BASIC"
				},
				{
					"name": "STANDARD HA",
					"value": "STANDARD_HA"
				}
			],
			"routing": {
				"send": {
					"property": "tier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Transit Encryption Mode",
			"name": "transitEncryptionMode",
			"type": "options",
			"default": "TRANSIT_ENCRYPTION_MODE_UNSPECIFIED",
			"description": "Optional. The TLS mode of the Redis instance. If not provided, TLS is disabled for the instance.",
			"options": [
				{
					"name": "TRANSIT ENCRYPTION MODE UNSPECIFIED",
					"value": "TRANSIT_ENCRYPTION_MODE_UNSPECIFIED"
				},
				{
					"name": "SERVER AUTHENTICATION",
					"value": "SERVER_AUTHENTICATION"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				}
			],
			"routing": {
				"send": {
					"property": "transitEncryptionMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Redis Projects Locations Instances Create"
					]
				}
			}
		},
];
