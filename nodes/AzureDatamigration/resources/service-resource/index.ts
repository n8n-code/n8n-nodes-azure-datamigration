import type { INodeProperties } from 'n8n-workflow';

export const serviceResourceDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Service Resource"
					]
				}
			},
			"options": [
				{
					"name": "Services Get",
					"value": "Services Get",
					"action": "Get DMS Service Instance",
					"description": "The services resource is the top-level resource that represents the Data Migration Service. The GET method retrieves information about a service instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/subscriptions/{{$parameter[\"subscriptionId\"]}}/resourceGroups/{{$parameter[\"groupName\"]}}/providers/Microsoft.DataMigration/services/{{$parameter[\"serviceName\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Resource"
					],
					"operation": [
						"Services Get"
					]
				}
			}
		},
];
