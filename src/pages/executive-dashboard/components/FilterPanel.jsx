import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterPanel = ({ onFiltersChange }) => {
  const [dateRange, setDateRange] = useState('30d');
  const [department, setDepartment] = useState('all');
  const [subscriptionType, setSubscriptionType] = useState('all');
  const [paymentStatus, setPaymentStatus] = useState('all');
  const [isExpanded, setIsExpanded] = useState(true);

  const dateRangeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' },
    { value: 'custom', label: 'Custom range' }
  ];

  const departmentOptions = [
    { value: 'all', label: 'All Departments' },
    { value: 'front-desk', label: 'Front Desk' },
    { value: 'management', label: 'Management' },
    { value: 'trainers', label: 'Personal Trainers' },
    { value: 'maintenance', label: 'Maintenance' }
  ];

  const subscriptionTypeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: 'annual', label: 'Annual' },
    { value: 'premium', label: 'Premium' },
    { value: 'basic', label: 'Basic' }
  ];

  const paymentStatusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'paid', label: 'Paid' },
    { value: 'pending', label: 'Pending' },
    { value: 'overdue', label: 'Overdue' },
    { value: 'failed', label: 'Failed' }
  ];

  const handleFilterChange = (filterType, value) => {
    const filters = {
      dateRange,
      department,
      subscriptionType,
      paymentStatus
    };
    
    filters[filterType] = value;
    
    switch (filterType) {
      case 'dateRange':
        setDateRange(value);
        break;
      case 'department':
        setDepartment(value);
        break;
      case 'subscriptionType':
        setSubscriptionType(value);
        break;
      case 'paymentStatus':
        setPaymentStatus(value);
        break;
    }
    
    onFiltersChange?.(filters);
  };

  const resetFilters = () => {
    setDateRange('30d');
    setDepartment('all');
    setSubscriptionType('all');
    setPaymentStatus('all');
    onFiltersChange?.({
      dateRange: '30d',
      department: 'all',
      subscriptionType: 'all',
      paymentStatus: 'all'
    });
  };

  const quickFilters = [
    { label: 'Today', action: () => handleFilterChange('dateRange', '1d') },
    { label: 'This Week', action: () => handleFilterChange('dateRange', '7d') },
    { label: 'This Month', action: () => handleFilterChange('dateRange', '30d') },
    { label: 'Overdue Only', action: () => handleFilterChange('paymentStatus', 'overdue') }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Filters & Controls</h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          />
        </div>
      </div>
      {isExpanded && (
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Quick Filters */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Quick Filters</h4>
            <div className="grid grid-cols-2 gap-2">
              {quickFilters?.map((filter, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={filter?.action}
                  className="text-xs"
                >
                  {filter?.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Date Range */}
          <div>
            <Select
              label="Date Range"
              options={dateRangeOptions}
              value={dateRange}
              onChange={(value) => handleFilterChange('dateRange', value)}
            />
            
            {dateRange === 'custom' && (
              <div className="mt-3 space-y-2">
                <Input
                  type="date"
                  label="Start Date"
                  className="text-sm"
                />
                <Input
                  type="date"
                  label="End Date"
                  className="text-sm"
                />
              </div>
            )}
          </div>

          {/* Department Filter */}
          <div>
            <Select
              label="Department"
              options={departmentOptions}
              value={department}
              onChange={(value) => handleFilterChange('department', value)}
            />
          </div>

          {/* Subscription Type */}
          <div>
            <Select
              label="Subscription Type"
              options={subscriptionTypeOptions}
              value={subscriptionType}
              onChange={(value) => handleFilterChange('subscriptionType', value)}
            />
          </div>

          {/* Payment Status */}
          <div>
            <Select
              label="Payment Status"
              options={paymentStatusOptions}
              value={paymentStatus}
              onChange={(value) => handleFilterChange('paymentStatus', value)}
            />
          </div>

          {/* Advanced Options */}
          <div className="pt-4 border-t border-border">
            <h4 className="text-sm font-medium text-foreground mb-3">Advanced Options</h4>
            <div className="space-y-3">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded border-border" />
                <span className="text-sm text-foreground">Include inactive members</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded border-border" />
                <span className="text-sm text-foreground">Show trial memberships</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded border-border" />
                <span className="text-sm text-foreground">Include staff accounts</span>
              </label>
            </div>
          </div>
        </div>
      )}
      <div className="p-6 border-t border-border space-y-3">
        <Button variant="outline" fullWidth onClick={resetFilters}>
          <Icon name="RotateCcw" size={16} className="mr-2" />
          Reset Filters
        </Button>
        
        <Button variant="default" fullWidth>
          <Icon name="Download" size={16} className="mr-2" />
          Export Data
        </Button>
      </div>
    </div>
  );
};

export default FilterPanel;