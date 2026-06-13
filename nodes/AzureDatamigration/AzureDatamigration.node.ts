import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { standardOperationDescription } from './resources/standard-operation';
import { getDescription } from './resources/get';
import { serviceResourceDescription } from './resources/service-resource';
import { projectResourceDescription } from './resources/project-resource';

export class AzureDatamigration implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Datamigration',
                name: 'N8nDevAzureDatamigration',
                icon: { light: 'file:./azure-datamigration.png', dark: 'file:./azure-datamigration.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Migrates data between on-premise and Azure databases, or across database software versions.',
                defaults: { name: 'Azure Datamigration' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureDatamigrationApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Standard Operation",
					"value": "Standard Operation",
					"description": ""
				},
				{
					"name": "GET",
					"value": "GET",
					"description": ""
				},
				{
					"name": "Service Resource",
					"value": "Service Resource",
					"description": ""
				},
				{
					"name": "Project Resource",
					"value": "Project Resource",
					"description": ""
				}
			],
			"default": ""
		},
		...standardOperationDescription,
		...getDescription,
		...serviceResourceDescription,
		...projectResourceDescription
                ],
        };
}
