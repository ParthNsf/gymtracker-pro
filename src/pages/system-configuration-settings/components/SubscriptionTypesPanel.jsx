import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const SubscriptionTypesPanel = ({ onSave }) => {
  const [subscriptionTypes, setSubscriptionTypes] = useState([
    {
      id: 1,
      name: "Basic Monthly",
      duration: 1,
      durationType: "month",
      price: 49.99,
      description: "Access to gym equipment and basic facilities",
      features: ["Gym Equipment Access", "Locker Room", "Basic Support"],
      autoRenewal: true,
      trialPeriod: 0,
      setupFee: 0,
      isActive: true,
      maxMembers: null,
      accessHours: "24/7"
    },
    {
      id: 2,
      name: "Premium Monthly",
      duration: 1,
      durationType: "month",
      price: 79.99,
      description: "Full access with personal training sessions",
      features: ["All Basic Features", "Personal Training", "Group Classes", "Nutrition Consultation"],
      autoRenewal: true,
      trialPeriod: 7,
      setupFee: 25.00,
      isActive: true,
      maxMembers: null,
      accessHours: "24/7"
    },
    {
      id: 3,
      name: "Annual Premium",
      duration: 12,
      durationType: "month",
      price: 799.99,
      description: "Best value annual membership with all benefits",
      features: ["All Premium Features", "Guest Passes", "Priority Booking", "Merchandise Discount"],
      autoRenewal: true,
      trialPeriod: 14,
      setupFee: 0,
      isActive: true,
      maxMembers: null,
      accessHours: "24/7"
    }
  ]);

  const [editingType, setEditingType] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [bulkEditMode, setBulkEditMode] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const durationTypeOptions = [
    { value: "day", label: "Days" },
    { value: "week", label: "Weeks" },
    { value: "month", label: "Months" },
    { value: "year", label: "Years" }
  ];

  const accessHoursOptions = [
    { value: "24/7", label: "24/7 Access" },
    { value: "business", label: "Business Hours Only" },
    { value: "peak", label: "Peak Hours (6AM-10PM)" },
    { value: "off-peak", label: "Off-Peak Hours" }
  ];

  const handleCreateNew = () => {
    const newType = {
      id: Date.now(),
      name: "",
      duration: 1,
      durationType: "month",
      price: 0,
      description: "",
      features: [],
      autoRenewal: true,
      trialPeriod: 0,
      setupFee: 0,
      isActive: true,
      maxMembers: null,
      accessHours: "24/7"
    };
    setEditingType(newType);
    setIsCreating(true);
  };

  const handleEdit = (type) => {
    setEditingType({ ...type });
    setIsCreating(false);
  };

  const handleSaveType = () => {
    if (isCreating) {
      setSubscriptionTypes(prev => [...prev, editingType]);
    } else {
      setSubscriptionTypes(prev =>
        prev?.map(type => type?.id === editingType?.id ? editingType : type)
      );
    }
    setEditingType(null);
    setIsCreating(false);
  };

  const handleDeleteType = (id) => {
    setSubscriptionTypes(prev => prev?.filter(type => type?.id !== id));
  };

  const handleBulkAction = (action) => {
    if (action === 'activate') {
      setSubscriptionTypes(prev =>
        prev?.map(type =>
          selectedTypes?.includes(type?.id) ? { ...type, isActive: true } : type
        )
      );
    } else if (action === 'deactivate') {
      setSubscriptionTypes(prev =>
        prev?.map(type =>
          selectedTypes?.includes(type?.id) ? { ...type, isActive: false } : type
        )
      );
    } else if (action === 'delete') {
      setSubscriptionTypes(prev =>
        prev?.filter(type => !selectedTypes?.includes(type?.id))
      );
    }
    setSelectedTypes([]);
    setBulkEditMode(false);
  };

  const handleSaveAll = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      onSave(subscriptionTypes);
    } finally {
      setIsLoading(false);
    }
  };

  const addFeature = (feature) => {
    if (feature && !editingType?.features?.includes(feature)) {
      setEditingType(prev => ({
        ...prev,
        features: [...prev?.features, feature]
      }));
    }
  };

  const removeFeature = (index) => {
    setEditingType(prev => ({
      ...prev,
      features: prev?.features?.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Subscription Types</h3>
          <p className="text-sm text-muted-foreground">Manage membership plans, pricing, and features</p>
        </div>
        <div className="flex items-center space-x-3">
          {bulkEditMode && selectedTypes?.length > 0 && (
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkAction('activate')}
                iconName="CheckCircle"
              >
                Activate
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkAction('deactivate')}
                iconName="XCircle"
              >
                Deactivate
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleBulkAction('delete')}
                iconName="Trash2"
              >
                Delete
              </Button>
            </div>
          )}
          <Button
            variant="outline"
            onClick={() => setBulkEditMode(!bulkEditMode)}
            iconName={bulkEditMode ? "X" : "Edit3"}
          >
            {bulkEditMode ? "Cancel" : "Bulk Edit"}
          </Button>
          <Button
            onClick={handleCreateNew}
            iconName="Plus"
          >
            Add New Type
          </Button>
          <Button
            variant="secondary"
            onClick={handleSaveAll}
            loading={isLoading}
            iconName="Save"
          >
            Save All Changes
          </Button>
        </div>
      </div>
      {/* Subscription Types Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {subscriptionTypes?.map((type) => (
          <div
            key={type?.id}
            className={`bg-card border rounded-lg p-6 transition-hover ${
              type?.isActive ? 'border-border' : 'border-muted bg-muted/50'
            } ${bulkEditMode ? 'cursor-pointer hover:border-primary' : ''}`}
            onClick={() => {
              if (bulkEditMode) {
                setSelectedTypes(prev =>
                  prev?.includes(type?.id)
                    ? prev?.filter(id => id !== type?.id)
                    : [...prev, type?.id]
                );
              }
            }}
          >
            {bulkEditMode && (
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  checked={selectedTypes?.includes(type?.id)}
                  onChange={() => {}}
                  className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                />
              </div>
            )}

            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-semibold text-foreground">{type?.name}</h4>
                  {!type?.isActive && (
                    <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
                      Inactive
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-2">{type?.description}</p>
                <div className="flex items-baseline space-x-1">
                  <span className="text-2xl font-bold text-foreground">${type?.price}</span>
                  <span className="text-sm text-muted-foreground">
                    /{type?.duration} {type?.durationType}{type?.duration > 1 ? 's' : ''}
                  </span>
                </div>
              </div>
              {!bulkEditMode && (
                <div className="flex items-center space-x-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleEdit(type)}
                    iconName="Edit2"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteType(type?.id)}
                    iconName="Trash2"
                  />
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Trial Period:</span>
                <span className="text-foreground">
                  {type?.trialPeriod > 0 ? `${type?.trialPeriod} days` : 'None'}
                </span>
              </div>
              
              {type?.setupFee > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Setup Fee:</span>
                  <span className="text-foreground">${type?.setupFee}</span>
                </div>
              )}

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Auto Renewal:</span>
                <span className={`text-sm ${type?.autoRenewal ? 'text-success' : 'text-muted-foreground'}`}>
                  {type?.autoRenewal ? 'Enabled' : 'Disabled'}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Access Hours:</span>
                <span className="text-foreground">{type?.accessHours}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-border">
              <div className="text-xs text-muted-foreground mb-2">Features:</div>
              <div className="flex flex-wrap gap-1">
                {type?.features?.slice(0, 3)?.map((feature, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full"
                  >
                    {feature}
                  </span>
                ))}
                {type?.features?.length > 3 && (
                  <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
                    +{type?.features?.length - 3} more
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Edit Modal */}
      {editingType && (
        <div className="fixed inset-0 z-1000 bg-black/50 backdrop-blur-sm">
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-2xl bg-popover border border-border rounded-lg shadow-modal max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-popover-foreground">
                    {isCreating ? 'Create New Subscription Type' : 'Edit Subscription Type'}
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setEditingType(null);
                      setIsCreating(false);
                    }}
                    iconName="X"
                  />
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Subscription Name"
                      type="text"
                      value={editingType?.name}
                      onChange={(e) => setEditingType(prev => ({ ...prev, name: e?.target?.value }))}
                      placeholder="e.g., Premium Monthly"
                      required
                    />

                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        label="Duration"
                        type="number"
                        value={editingType?.duration}
                        onChange={(e) => setEditingType(prev => ({ ...prev, duration: parseInt(e?.target?.value) }))}
                        min="1"
                        required
                      />
                      <Select
                        label="Type"
                        options={durationTypeOptions}
                        value={editingType?.durationType}
                        onChange={(value) => setEditingType(prev => ({ ...prev, durationType: value }))}
                        required
                      />
                    </div>
                  </div>

                  <Input
                    label="Description"
                    type="text"
                    value={editingType?.description}
                    onChange={(e) => setEditingType(prev => ({ ...prev, description: e?.target?.value }))}
                    placeholder="Brief description of the subscription"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Input
                      label="Price ($)"
                      type="number"
                      value={editingType?.price}
                      onChange={(e) => setEditingType(prev => ({ ...prev, price: parseFloat(e?.target?.value) }))}
                      min="0"
                      step="0.01"
                      required
                    />

                    <Input
                      label="Trial Period (days)"
                      type="number"
                      value={editingType?.trialPeriod}
                      onChange={(e) => setEditingType(prev => ({ ...prev, trialPeriod: parseInt(e?.target?.value) }))}
                      min="0"
                    />

                    <Input
                      label="Setup Fee ($)"
                      type="number"
                      value={editingType?.setupFee}
                      onChange={(e) => setEditingType(prev => ({ ...prev, setupFee: parseFloat(e?.target?.value) }))}
                      min="0"
                      step="0.01"
                    />
                  </div>

                  <Select
                    label="Access Hours"
                    options={accessHoursOptions}
                    value={editingType?.accessHours}
                    onChange={(value) => setEditingType(prev => ({ ...prev, accessHours: value }))}
                    required
                  />

                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-popover-foreground">Features</label>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {editingType?.features?.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-1 px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm"
                        >
                          <span>{feature}</span>
                          <button
                            type="button"
                            onClick={() => removeFeature(index)}
                            className="text-muted-foreground hover:text-foreground"
                          >
                            <Icon name="X" size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Add feature..."
                        className="flex-1 px-3 py-2 bg-background border border-border rounded-md text-sm text-popover-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        onKeyPress={(e) => {
                          if (e?.key === 'Enter') {
                            addFeature(e?.target?.value);
                            e.target.value = '';
                          }
                        }}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          const input = e?.target?.closest('div')?.querySelector('input');
                          addFeature(input?.value);
                          input.value = '';
                        }}
                        iconName="Plus"
                      >
                        Add
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={editingType?.autoRenewal}
                        onChange={(e) => setEditingType(prev => ({ ...prev, autoRenewal: e?.target?.checked }))}
                        className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                      />
                      <span className="text-sm text-popover-foreground">Auto Renewal</span>
                    </label>

                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={editingType?.isActive}
                        onChange={(e) => setEditingType(prev => ({ ...prev, isActive: e?.target?.checked }))}
                        className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                      />
                      <span className="text-sm text-popover-foreground">Active</span>
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-3 mt-8 pt-6 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setEditingType(null);
                      setIsCreating(false);
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSaveType}
                    iconName="Save"
                  >
                    {isCreating ? 'Create' : 'Save Changes'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubscriptionTypesPanel;