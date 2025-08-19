import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const FilterSidebar = ({ filters, onFilterChange, onClearFilters, onSavePreset }) => {
  const [presetName, setPresetName] = useState('');
  const [showSavePreset, setShowSavePreset] = useState(false);

  const statusOptions = [
    { value: 'active', label: 'Active', count: 156 },
    { value: 'expired', label: 'Expired', count: 23 },
    { value: 'pending', label: 'Pending', count: 8 },
    { value: 'suspended', label: 'Suspended', count: 5 }
  ];

  const subscriptionTypes = [
    { value: 'monthly', label: 'Monthly', count: 89 },
    { value: 'quarterly', label: 'Quarterly', count: 45 },
    { value: 'annual', label: 'Annual', count: 58 },
    { value: 'custom', label: 'Custom', count: 12 }
  ];

  const paymentStatusOptions = [
    { value: 'paid', label: 'Paid', count: 167 },
    { value: 'overdue', label: 'Overdue', count: 15 },
    { value: 'pending', label: 'Pending', count: 10 }
  ];

  const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const savedPresets = [
    { id: 1, name: 'Active Monthly', filters: { status: ['active'], type: ['monthly'] } },
    { id: 2, name: 'Overdue Payments', filters: { paymentStatus: ['overdue'] } },
    { id: 3, name: 'Expiring Soon', filters: { dateRange: 'week', status: ['active'] } }
  ];

  const handleStatusChange = (status, checked) => {
    const currentStatus = filters?.status || [];
    const newStatus = checked 
      ? [...currentStatus, status]
      : currentStatus?.filter(s => s !== status);
    onFilterChange({ ...filters, status: newStatus });
  };

  const handleTypeChange = (type, checked) => {
    const currentTypes = filters?.subscriptionType || [];
    const newTypes = checked 
      ? [...currentTypes, type]
      : currentTypes?.filter(t => t !== type);
    onFilterChange({ ...filters, subscriptionType: newTypes });
  };

  const handlePaymentStatusChange = (status, checked) => {
    const currentStatus = filters?.paymentStatus || [];
    const newStatus = checked 
      ? [...currentStatus, status]
      : currentStatus?.filter(s => s !== status);
    onFilterChange({ ...filters, paymentStatus: newStatus });
  };

  const handleSavePreset = () => {
    if (presetName?.trim()) {
      onSavePreset(presetName, filters);
      setPresetName('');
      setShowSavePreset(false);
    }
  };

  const applyPreset = (preset) => {
    onFilterChange(preset?.filters);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters?.status?.length) count += filters?.status?.length;
    if (filters?.subscriptionType?.length) count += filters?.subscriptionType?.length;
    if (filters?.paymentStatus?.length) count += filters?.paymentStatus?.length;
    if (filters?.dateRange && filters?.dateRange !== 'all') count += 1;
    return count;
  };

  return (
    <div className="w-80 bg-card border-r border-border h-full overflow-y-auto">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Filters</h3>
          <div className="flex items-center space-x-2">
            {getActiveFilterCount() > 0 && (
              <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                {getActiveFilterCount()}
              </span>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
            >
              Clear
            </Button>
          </div>
        </div>

        {/* Saved Presets */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium text-foreground">Saved Presets</h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSavePreset(!showSavePreset)}
              iconName="Plus"
            />
          </div>
          
          {showSavePreset && (
            <div className="mb-3 p-3 bg-muted rounded-lg">
              <input
                type="text"
                placeholder="Preset name"
                value={presetName}
                onChange={(e) => setPresetName(e?.target?.value)}
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm mb-2"
              />
              <div className="flex space-x-2">
                <Button size="sm" onClick={handleSavePreset}>Save</Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setShowSavePreset(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}

          <div className="space-y-1">
            {savedPresets?.map((preset) => (
              <button
                key={preset?.id}
                onClick={() => applyPreset(preset)}
                className="w-full text-left px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-hover"
              >
                {preset?.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6">
        {/* Subscription Status */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Subscription Status</h4>
          <div className="space-y-2">
            {statusOptions?.map((option) => (
              <div key={option?.value} className="flex items-center justify-between">
                <Checkbox
                  label={option?.label}
                  checked={filters?.status?.includes(option?.value) || false}
                  onChange={(e) => handleStatusChange(option?.value, e?.target?.checked)}
                />
                <span className="text-xs text-muted-foreground">{option?.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Subscription Type */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Subscription Type</h4>
          <div className="space-y-2">
            {subscriptionTypes?.map((type) => (
              <div key={type?.value} className="flex items-center justify-between">
                <Checkbox
                  label={type?.label}
                  checked={filters?.subscriptionType?.includes(type?.value) || false}
                  onChange={(e) => handleTypeChange(type?.value, e?.target?.checked)}
                />
                <span className="text-xs text-muted-foreground">{type?.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Status */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Payment Status</h4>
          <div className="space-y-2">
            {paymentStatusOptions?.map((option) => (
              <div key={option?.value} className="flex items-center justify-between">
                <Checkbox
                  label={option?.label}
                  checked={filters?.paymentStatus?.includes(option?.value) || false}
                  onChange={(e) => handlePaymentStatusChange(option?.value, e?.target?.checked)}
                />
                <span className="text-xs text-muted-foreground">{option?.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Date Range */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Date Range</h4>
          <Select
            options={dateRangeOptions}
            value={filters?.dateRange || 'all'}
            onChange={(value) => onFilterChange({ ...filters, dateRange: value })}
            placeholder="Select date range"
          />
          
          {filters?.dateRange === 'custom' && (
            <div className="mt-3 space-y-2">
              <input
                type="date"
                value={filters?.startDate || ''}
                onChange={(e) => onFilterChange({ ...filters, startDate: e?.target?.value })}
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm"
              />
              <input
                type="date"
                value={filters?.endDate || ''}
                onChange={(e) => onFilterChange({ ...filters, endDate: e?.target?.value })}
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm"
              />
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-medium text-foreground mb-3">Quick Stats</h4>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Subscriptions</span>
              <span className="font-medium text-foreground">192</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Active</span>
              <span className="font-medium text-success">156</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Expiring Soon</span>
              <span className="font-medium text-warning">12</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Overdue</span>
              <span className="font-medium text-error">15</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;