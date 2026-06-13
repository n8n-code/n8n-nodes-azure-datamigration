import type { INodeProperties } from 'n8n-workflow';

export const standardOperationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Standard Operation"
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
				},
				{
					"name": "Projects Get",
					"value": "Projects Get",
					"action": "Get project information",
					"description": "The project resource is a nested resource representing a stored migration project. The GET method retrieves information about a project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/subscriptions/{{$parameter[\"subscriptionId\"]}}/resourceGroups/{{$parameter[\"groupName\"]}}/providers/Microsoft.DataMigration/services/{{$parameter[\"serviceName\"]}}/projects/{{$parameter[\"projectName\"]}}"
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
						"Standard Operation"
					],
					"operation": [
						"Services Get"
					]
				}
			}
		},
		{
			"displayName": "GET /subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Standard Operation"
					],
					"operation": [
						"Projects Get"
					]
				}
			}
		},
];
