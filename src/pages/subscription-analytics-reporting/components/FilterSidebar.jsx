import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ isCollapsed, onToggleCollapse, filters, onFiltersChange }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const subscriptionTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: 'annual', label: 'Annual' },
    { value: 'custom', label: 'Custom' }
  ];

  const paymentMethods = [
    { value: 'all', label: 'All Methods' },
    { value: 'credit_card', label: 'Credit Card' },
    { value: 'debit_card', label: 'Debit Card' },
    { value: 'cash', label: 'Cash' },
    { value: 'bank_transfer', label: 'Bank Transfer' }
  ];

  const acquisitionChannels = [
    { value: 'all', label: 'All Channels' },
    { value: 'walk_in', label: 'Walk-in' },
    { value: 'referral', label: 'Referral' },
    { value: 'online', label: 'Online' },
    { value: 'social_media', label: 'Social Media' },
    { value: 'advertising', label: 'Advertising' }
  ];

  const staffMembers = [
    { value: 'all', label: 'All Staff' },
    { value: 'john_doe', label: 'John Doe' },
    { value: 'sarah_johnson', label: 'Sarah Johnson' },
    { value: 'mike_wilson', label: 'Mike Wilson' },
    { value: 'emily_davis', label: 'Emily Davis' }
  ];

  const handleFilterChange = (key, value) => {
    const updatedFilters = { ...localFilters, [key]: value };
    setLocalFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleApplyFilters = () => {
    onFiltersChange(localFilters);
  };

  const handleResetFilters = () => {
    const resetFilters = {
      dateRange: { start: '', end: '' },
      subscriptionType: 'all',
      paymentMethod: 'all',
      acquisitionChannel: 'all',
      staffMember: 'all',
      includeExpired: false,
      includePending: true,
      includeActive: true
    };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  if (isCollapsed) {
    return (
      <div className="w-12 bg-card border-r border-border h-full flex flex-col items-center py-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
          iconName="ChevronRight"
          className="mb-4"
        />
        <div className="flex flex-col space-y-2">
          <Button
            variant="ghost"
            size="icon"
            iconName="Filter"
            title="Filters"
          />
          <Button
            variant="ghost"
            size="icon"
            iconName="Calendar"
            title="Date Range"
          />
          <Button
            variant="ghost"
            size="icon"
            iconName="RotateCcw"
            title="Reset Filters"
            onClick={handleResetFilters}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-card border-r border-border h-full overflow-y-auto">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Filters & Analysis</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            iconName="ChevronLeft"
          />
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleApplyFilters}
            iconName="Filter"
            iconPosition="left"
            className="flex-1"
          >
            Apply
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleResetFilters}
            iconName="RotateCcw"
            iconPosition="left"
            className="flex-1"
          >
            Reset
          </Button>
        </div>
      </div>
      <div className="p-4 space-y-6">
        {/* Date Range */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">Date Range</h3>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="date"
              label="Start Date"
              value={localFilters?.dateRange?.start || ''}
              onChange={(e) => handleFilterChange('dateRange', {
                ...localFilters?.dateRange,
                start: e?.target?.value
              })}
            />
            <Input
              type="date"
              label="End Date"
              value={localFilters?.dateRange?.end || ''}
              onChange={(e) => handleFilterChange('dateRange', {
                ...localFilters?.dateRange,
                end: e?.target?.value
              })}
            />
          </div>
          
          <div className="flex flex-wrap gap-1">
            {[
              { label: 'Last 7 days', days: 7 },
              { label: 'Last 30 days', days: 30 },
              { label: 'Last 90 days', days: 90 },
              { label: 'This Year', days: 365 }
            ]?.map((preset) => (
              <Button
                key={preset?.days}
                variant="ghost"
                size="xs"
                onClick={() => {
                  const endDate = new Date();
                  const startDate = new Date();
                  startDate?.setDate(endDate?.getDate() - preset?.days);
                  handleFilterChange('dateRange', {
                    start: startDate?.toISOString()?.split('T')?.[0],
                    end: endDate?.toISOString()?.split('T')?.[0]
                  });
                }}
                className="text-xs"
              >
                {preset?.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Subscription Type */}
        <div className="space-y-3">
          <Select
            label="Subscription Type"
            options={subscriptionTypes}
            value={localFilters?.subscriptionType || 'all'}
            onChange={(value) => handleFilterChange('subscriptionType', value)}
          />
        </div>

        {/* Payment Method */}
        <div className="space-y-3">
          <Select
            label="Payment Method"
            options={paymentMethods}
            value={localFilters?.paymentMethod || 'all'}
            onChange={(value) => handleFilterChange('paymentMethod', value)}
          />
        </div>

        {/* Acquisition Channel */}
        <div className="space-y-3">
          <Select
            label="Acquisition Channel"
            options={acquisitionChannels}
            value={localFilters?.acquisitionChannel || 'all'}
            onChange={(value) => handleFilterChange('acquisitionChannel', value)}
          />
        </div>

        {/* Staff Member */}
        <div className="space-y-3">
          <Select
            label="Staff Member"
            options={staffMembers}
            value={localFilters?.staffMember || 'all'}
            onChange={(value) => handleFilterChange('staffMember', value)}
          />
        </div>

        {/* Status Filters */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">Subscription Status</h3>
          <div className="space-y-2">
            <Checkbox
              label="Active Subscriptions"
              checked={localFilters?.includeActive || false}
              onChange={(e) => handleFilterChange('includeActive', e?.target?.checked)}
            />
            <Checkbox
              label="Pending Subscriptions"
              checked={localFilters?.includePending || false}
              onChange={(e) => handleFilterChange('includePending', e?.target?.checked)}
            />
            <Checkbox
              label="Expired Subscriptions"
              checked={localFilters?.includeExpired || false}
              onChange={(e) => handleFilterChange('includeExpired', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Quick Insights */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h3 className="text-sm font-medium text-foreground">Quick Insights</h3>
          <div className="space-y-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="TrendingUp"
              iconPosition="left"
              fullWidth
              className="justify-start"
            >
              Growth Analysis
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="Users"
              iconPosition="left"
              fullWidth
              className="justify-start"
            >
              Churn Analysis
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="DollarSign"
              iconPosition="left"
              fullWidth
              className="justify-start"
            >
              Revenue Forecast
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="Calendar"
              iconPosition="left"
              fullWidth
              className="justify-start"
            >
              Seasonal Patterns
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;