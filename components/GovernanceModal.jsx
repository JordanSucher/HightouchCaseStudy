import React, { useState } from 'react';

const GovernanceModal = ({ 
  showModal, 
  user,
  onSave, 
  onClose,
  currentWorkspace
}) => {
  const [sourceRules, setSourceRules] = useState(user?.governanceRules?.sourceRules || []);
  const [destinationRules, setDestinationRules] = useState(user?.governanceRules?.destinationRules || []);
  const [activeTab, setActiveTab] = useState('source');

  if (!showModal) return null;

  const addRule = (type) => {
    const newRule = {
      id: Date.now(),
      description: '',
      conditions: [],
      allowedItems: []
    };
    
    if (type === 'source') {
      setSourceRules([...sourceRules, newRule]);
    } else {
      setDestinationRules([...destinationRules, newRule]);
    }
  };

  const updateRule = (type, ruleId, updates) => {
    if (type === 'source') {
      setSourceRules(rules => 
        rules.map(rule => rule.id === ruleId ? { ...rule, ...updates } : rule)
      );
    } else {
      setDestinationRules(rules => 
        rules.map(rule => rule.id === ruleId ? { ...rule, ...updates } : rule)
      );
    }
  };

  const removeRule = (type, ruleId) => {
    if (type === 'source') {
      setSourceRules(rules => rules.filter(rule => rule.id !== ruleId));
    } else {
      setDestinationRules(rules => rules.filter(rule => rule.id !== ruleId));
    }
  };

  const addCondition = (type, ruleId) => {
    const newCondition = {
      id: Date.now(),
      field: '',
      operator: 'equals',
      value: ''
    };
    const rules = type === 'source' ? sourceRules : destinationRules;
    const rule = rules.find(r => r.id === ruleId);
    updateRule(type, ruleId, {
      conditions: [...(rule?.conditions || []), newCondition]
    });
  };

  const updateCondition = (type, ruleId, conditionId, updates) => {
    const rules = type === 'source' ? sourceRules : destinationRules;
    const rule = rules.find(r => r.id === ruleId);
    const updatedConditions = rule.conditions.map(condition => 
      condition.id === conditionId ? { ...condition, ...updates } : condition
    );
    updateRule(type, ruleId, { conditions: updatedConditions });
  };

  const removeCondition = (type, ruleId, conditionId) => {
    const rules = type === 'source' ? sourceRules : destinationRules;
    const rule = rules.find(r => r.id === ruleId);
    const updatedConditions = rule.conditions.filter(condition => condition.id !== conditionId);
    updateRule(type, ruleId, { conditions: updatedConditions });
  };

  const handleSave = () => {
    onSave({
      sourceRules,
      destinationRules
    });
  };

  const renderRuleSection = (type, rules) => {
    const itemType = type === 'source' ? 'sources' : 'destinations';
    const items = currentWorkspace?.[itemType] || [];
    
    return (
      <div>
        <div className="mb-6">
          <button
            onClick={() => addRule(type)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
          >
            Add New {type === 'source' ? 'Source' : 'Destination'} Rule
          </button>
        </div>

        <div className="space-y-6">
          {rules.map((rule, ruleIndex) => (
            <div key={rule.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-md font-medium text-gray-900">
                  {type === 'source' ? 'Source' : 'Destination'} Rule {ruleIndex + 1}
                </h4>
                <button
                  onClick={() => removeRule(type, rule.id)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Remove Rule
                </button>
              </div>

              {/* Rule Description */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Rule Description
                </label>
                <input
                  type="text"
                  value={rule.description}
                  onChange={(e) => updateRule(type, rule.id, { description: e.target.value })}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  placeholder={type === 'source' ? "e.g., Only access US customer data" : "e.g., Only sync to US marketing destinations"}
                />
              </div>

              {/* Data Filter Conditions */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-900">
                    Data Filter Conditions
                  </label>
                  <button
                    onClick={() => addCondition(type, rule.id)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    Add Condition
                  </button>
                </div>
                
                <div className="space-y-2">
                  {rule.conditions?.map(condition => (
                    <div key={condition.id} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={condition.field}
                        onChange={(e) => updateCondition(type, rule.id, condition.id, { field: e.target.value })}
                        className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                        placeholder="Field name (e.g., country, region, customer_type)"
                      />
                      <select
                        value={condition.operator}
                        onChange={(e) => updateCondition(type, rule.id, condition.id, { operator: e.target.value })}
                        className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                      >
                        <option value="equals">equals</option>
                        <option value="not_equals">not equals</option>
                        <option value="contains">contains</option>
                        <option value="in">in</option>
                        <option value="not_in">not in</option>
                      </select>
                      <input
                        type="text"
                        value={condition.value}
                        onChange={(e) => updateCondition(type, rule.id, condition.id, { value: e.target.value })}
                        className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                        placeholder="Value (e.g., US, CA, consumer)"
                      />
                      <button
                        onClick={() => removeCondition(type, rule.id, condition.id)}
                        className="text-red-600 hover:text-red-800 text-sm px-2"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Allowed Items */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Allowed {type === 'source' ? 'Sources' : 'Destinations'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {items.map(item => (
                    <label key={item.id} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={rule.allowedItems?.includes(item.id) || false}
                        onChange={(e) => {
                          const currentAllowed = rule.allowedItems || [];
                          const newAllowed = e.target.checked 
                            ? [...currentAllowed, item.id]
                            : currentAllowed.filter(id => id !== item.id);
                          updateRule(type, rule.id, { allowedItems: newAllowed });
                        }}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-2"
                      />
                      <span className="text-sm text-gray-900">{item.name}</span>
                    </label>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  If no {type === 'source' ? 'sources' : 'destinations'} are selected, user can access/sync to all {type === 'source' ? 'sources' : 'destinations'}
                </p>
              </div>
            </div>
          ))}
        </div>

        {rules.length === 0 && (
          <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
            No {type === 'source' ? 'source' : 'destination'} rules set. This user has access to all {type === 'source' ? 'sources' : 'destinations'}.
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-5xl mx-4 max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Data Governance Rules for {user?.name}
        </h3>
        
        <p className="text-sm text-gray-600 mb-6">
          Set separate rules for source data access and destination sync permissions. 
          For example: "Tim can only access US customer data from Snowflake and sync to US Google Ads account"
        </p>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('source')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'source'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Source Rules ({sourceRules.length})
            </button>
            <button
              onClick={() => setActiveTab('destination')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'destination'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Destination Rules ({destinationRules.length})
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'source' && renderRuleSection('source', sourceRules)}
        {activeTab === 'destination' && renderRuleSection('destination', destinationRules)}

        {/* Modal Actions */}
        <div className="flex justify-end space-x-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-md"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md"
          >
            Save Rules
          </button>
        </div>
      </div>
    </div>
  );
};

export default GovernanceModal;