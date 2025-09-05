// mockData.js
export const initialOrganization = {
  name: "ACME Corp",
  workspaces: {
    'marketing-us': {
      name: 'Marketing - US',
      sources: [
        { id: 1, name: 'Snowflake Production', type: 'Snowflake', status: 'connected', host: 'acme.snowflakecomputing.com', database: 'PROD_DB' },
        { id: 2, name: 'Google Analytics', type: 'Google Analytics', status: 'connected', propertyId: 'GA-12345' }
      ],
      destinations: [
        { id: 1, name: 'Salesforce Marketing Cloud', type: 'Salesforce', status: 'connected' },
        { id: 2, name: 'Google Ads - US', type: 'Google Ads', status: 'connected' },
        { id: 3, name: 'Facebook Ads - US', type: 'Facebook', status: 'connected' }
      ],
      folders: [
        { id: 1, name: 'Customer Lifecycle', models: [1, 2], syncs: [1, 2] },
        { id: 2, name: 'Paid Advertising', models: [3], syncs: [3, 4] },
        { id: 3, name: 'Email Marketing', models: [4], syncs: [5] }
      ],
      models: [
        { id: 1, name: 'Churned Users', folder: 1, source: 'Snowflake Production', lastRun: '2 hours ago' },
        { id: 2, name: 'High Value Customers', folder: 1, source: 'Snowflake Production', lastRun: '1 hour ago' },
        { id: 3, name: 'Lookalike Prospects', folder: 2, source: 'Snowflake Production', lastRun: '30 min ago' },
        { id: 4, name: 'Email Subscribers', folder: 3, source: 'Snowflake Production', lastRun: '4 hours ago' }
      ],
      syncs: [
        { id: 1, name: 'Churned Users → Salesforce', model: 1, destination: 1, folder: 1, status: 'running', lastRun: '2 hours ago' },
        { id: 2, name: 'High Value → Email Campaign', model: 2, destination: 1, folder: 1, status: 'success', lastRun: '1 hour ago' },
        { id: 3, name: 'Lookalikes → Google Ads', model: 3, destination: 2, folder: 2, status: 'success', lastRun: '30 min ago' },
        { id: 4, name: 'Lookalikes → Facebook Ads', model: 3, destination: 3, folder: 2, status: 'running', lastRun: '45 min ago' },
        { id: 5, name: 'Email List Sync', model: 4, destination: 1, folder: 3, status: 'success', lastRun: '4 hours ago' }
      ],
      users: [
        { id: 1, name: 'Sarah Johnson', email: 'sarah.johnson@acme.com', status: 'active', groups: [1] },
        { id: 2, name: 'Mike Chen', email: 'mike.chen@acme.com', status: 'active', groups: [1] },
        { id: 3, name: 'Lisa Rodriguez', email: 'lisa.rodriguez@acme.com', status: 'active', groups: [2], 
          governanceRules: {
            sourceRules: [
              {
                id: 1,
                description: 'Only access US customer data',
                conditions: [
                  { id: 1, field: 'country', operator: 'equals', value: 'US' },
                  { id: 2, field: 'customer_type', operator: 'equals', value: 'consumer' }
                ],
                allowedItems: [1]
              }
            ],
            destinationRules: [
              {
                id: 1,
                description: 'Only sync to US marketing destinations',
                conditions: [
                  { id: 1, field: 'region', operator: 'equals', value: 'US' }
                ],
                allowedItems: [1, 2]
              }
            ]
          }
        },
        { id: 4, name: 'David Kim', email: 'david.kim@acme.com', role: 'viewer', status: 'pending',
          governanceRules: {
            sourceRules: [
              {
                id: 1,
                description: 'Only aggregated data access',
                conditions: [
                  { id: 1, field: 'data_level', operator: 'equals', value: 'aggregated' }
                ],
                allowedItems: []
              },
              {
                id: 2,
                description: 'No PII data access',
                conditions: [
                  { id: 1, field: 'contains_pii', operator: 'equals', value: 'false' }
                ],
                allowedItems: []
              }
            ],
            destinationRules: []
          }
        }
      ],
      userGroups: [
        {
          id: 1,
          name: 'Marketing Team',
          description: 'Full access to marketing resources and campaigns',
          members: [1, 2],
          baseRole: 'editor',
          resourceAccess: {
            sources: [1, 2],
            destinations: [1, 2, 3],
            models: [1, 2, 3, 4],
            syncs: [1, 2, 3, 4, 5]
          },
          sourceRules: [
            {
              id: 1,
              description: 'Access to all customer data',
              conditions: [
                { id: 1, field: 'customer_status', operator: 'equals', value: 'active' }
              ],
              allowedItems: [1, 2]
            }
          ],
          destinationRules: [
            {
              id: 1,
              description: 'Marketing channels only',
              conditions: [
                { id: 1, field: 'channel_type', operator: 'equals', value: 'marketing' }
              ],
              allowedItems: [1, 2, 3]
            }
          ]
        },
        {
          id: 2,
          name: 'Analytics Team',
          description: 'Read-only access to data sources and models',
          members: [3],
          baseRole: 'viewer',
          resourceAccess: {
            sources: [1],
            destinations: [],
            models: [1, 2, 3, 4],
            syncs: []
          },
          sourceRules: [
            {
              id: 1,
              description: 'Non-PII data only',
              conditions: [
                { id: 1, field: 'contains_pii', operator: 'equals', value: 'false' }
              ],
              allowedItems: [1]
            }
          ],
          destinationRules: []
        },
        {
          id: 3,
          name: 'Customer Success',
          description: 'Access to customer lifecycle and support data',
          members: [],
          baseRole: 'editor',
          resourceAccess: {
            sources: [1],
            destinations: [1],
            models: [1, 2],
            syncs: [1, 2]
          },
          sourceRules: [
            {
              id: 1,
              description: 'Customer support data access',
              conditions: [
                { id: 1, field: 'data_category', operator: 'equals', value: 'customer_support' },
                { id: 2, field: 'customer_tier', operator: 'in', value: 'premium,enterprise' }
              ],
              allowedItems: [1]
            }
          ],
          destinationRules: [
            {
              id: 1,
              description: 'CRM systems only',
              conditions: [
                { id: 1, field: 'destination_type', operator: 'equals', value: 'crm' }
              ],
              allowedItems: [1]
            }
          ]
        }
      ]
    },
    'marketing-eu': {
      name: 'Marketing - EU',
      sources: [
        { id: 1, name: 'Snowflake Production', type: 'Snowflake', status: 'connected' }
      ],
      destinations: [
        { id: 1, name: 'Salesforce Marketing Cloud', type: 'Salesforce', status: 'connected' },
        { id: 2, name: 'Google Ads - EU', type: 'Google Ads', status: 'connected' }
      ],
      folders: [
        { id: 1, name: 'GDPR Compliant Campaigns', models: [1], syncs: [1] }
      ],
      models: [
        { id: 1, name: 'EU Consented Users', folder: 1, source: 'Snowflake Production', lastRun: '1 hour ago' }
      ],
      syncs: [
        { id: 1, name: 'EU Users → Google Ads EU', model: 1, destination: 2, folder: 1, status: 'success', lastRun: '1 hour ago' }
      ],
      users: [
        { id: 1, name: 'Anna Müller', email: 'anna.muller@acme.com', role: 'admin', status: 'active' },
        { id: 2, name: 'Pierre Dubois', email: 'pierre.dubois@acme.com', role: 'editor', status: 'active' }
      ]
    },
    'digital-experience': {
      name: 'Digital Experience',
      sources: [
        { id: 1, name: 'Snowflake Production', type: 'Snowflake', status: 'connected' }
      ],
      destinations: [
        { id: 1, name: 'DynamoDB', type: 'DynamoDB', status: 'connected' },
        { id: 2, name: 'Personalization Engine', type: 'Custom API', status: 'connected' }
      ],
      folders: [
        { id: 1, name: 'Website Personalization', models: [1, 2], syncs: [1, 2] }
      ],
      models: [
        { id: 1, name: 'User Preferences', folder: 1, source: 'Snowflake Production', lastRun: '15 min ago' },
        { id: 2, name: 'Product Recommendations', folder: 1, source: 'Snowflake Production', lastRun: '20 min ago' }
      ],
      syncs: [
        { id: 1, name: 'Preferences → DynamoDB', model: 1, destination: 1, folder: 1, status: 'running', lastRun: '15 min ago' },
        { id: 2, name: 'Recommendations → API', model: 2, destination: 2, folder: 1, status: 'success', lastRun: '20 min ago' }
      ],
      users: [
        { id: 1, name: 'Alex Thompson', email: 'alex.thompson@acme.com', role: 'admin', status: 'active' },
        { id: 2, name: 'Priya Patel', email: 'priya.patel@acme.com', role: 'editor', status: 'active' }
      ]
    }
  }
};
