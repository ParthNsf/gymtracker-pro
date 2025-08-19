import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchAndFilterBar = ({ 
  searchQuery, 
  onSearchChange, 
  filters, 
  onFilterChange, 
  onExport,
  totalCount,
  filteredCount 
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeFilterChips, setActiveFilterChips] = useState([]);
  const searchRef = useRef(null);

  // Mock search suggestions
  const mockSuggestions = [
    { type: 'client', value: 'John Smith', icon: 'User' },
    { type: 'client', value: 'Sarah Johnson', icon: 'User' },
    { type: 'client', value: 'Mike Wilson', icon: 'User' },
    { type: 'subscription', value: 'Monthly Premium', icon: 'CreditCard' },
    { type: 'subscription', value: 'Annual Basic', icon: 'CreditCard' },
    { type: 'status', value: 'Active', icon: 'CheckCircle' },
    { type: 'status', value: 'Expired', icon: 'XCircle' }
  ];

  useEffect(() => {
    // Update active filter chips based on current filters
    const chips = [];
    
    if (filters?.status?.length) {
      filters?.status?.forEach(status => {
        chips?.push({
          id: `status-${status}`,
          label: `Status: ${status}`,
          type: 'status',
          value: status,
          color: 'bg-blue-100 text-blue-800'
        });
      });
    }
    
    if (filters?.subscriptionType?.length) {
      filters?.subscriptionType?.forEach(type => {
        chips?.push({
          id: `type-${type}`,
          label: `Type: ${type}`,
          type: 'subscriptionType',
          value: type,
          color: 'bg-green-100 text-green-800'
        });
      });
    }
    
    if (filters?.paymentStatus?.length) {
      filters?.paymentStatus?.forEach(status => {
        chips?.push({
          id: `payment-${status}`,
          label: `Payment: ${status}`,
          type: 'paymentStatus',
          value: status,
          color: 'bg-purple-100 text-purple-800'
        });
      });
    }
    
    if (filters?.dateRange && filters?.dateRange !== 'all') {
      chips?.push({
        id: 'date-range',
        label: `Date: ${filters?.dateRange}`,
        type: 'dateRange',
        value: filters?.dateRange,
        color: 'bg-orange-100 text-orange-800'
      });
    }
    
    setActiveFilterChips(chips);
  }, [filters]);

  useEffect(() => {
    // Filter suggestions based on search query
    if (searchQuery?.length > 0) {
      const filtered = mockSuggestions?.filter(suggestion =>
        suggestion?.value?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
      setSearchSuggestions(filtered?.slice(0, 5));
      setShowSuggestions(true);
    } else {
      setSearchSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  const handleSearchFocus = () => {
    setIsSearchFocused(true);
    if (searchQuery?.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleSearchBlur = () => {
    setIsSearchFocused(false);
    // Delay hiding suggestions to allow for clicks
    setTimeout(() => setShowSuggestions(false), 200);
  };

  const handleSuggestionClick = (suggestion) => {
    onSearchChange(suggestion?.value);
    setShowSuggestions(false);
    searchRef?.current?.blur();
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Escape') {
      setShowSuggestions(false);
      searchRef?.current?.blur();
    }
  };

  const removeFilterChip = (chip) => {
    const newFilters = { ...filters };
    
    if (chip?.type === 'dateRange') {
      delete newFilters?.dateRange;
    } else if (newFilters?.[chip?.type]) {
      newFilters[chip.type] = newFilters?.[chip?.type]?.filter(item => item !== chip?.value);
      if (newFilters?.[chip?.type]?.length === 0) {
        delete newFilters?.[chip?.type];
      }
    }
    
    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    onFilterChange({});
    onSearchChange('');
  };

  const exportOptions = [
    { value: 'csv', label: 'Export as CSV', icon: 'FileText' },
    { value: 'excel', label: 'Export as Excel', icon: 'FileSpreadsheet' },
    { value: 'pdf', label: 'Export as PDF', icon: 'FileText' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      {/* Search Bar */}
      <div className="flex items-center space-x-4 mb-4">
        <div className="flex-1 relative">
          <div className={`relative flex items-center ${isSearchFocused ? 'ring-2 ring-ring' : ''} rounded-md`}>
            <Icon 
              name="Search" 
              size={20} 
              className="absolute left-3 text-muted-foreground" 
            />
            <input
              ref={searchRef}
              type="text"
              placeholder="Search clients, subscriptions, or status..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e?.target?.value)}
              onFocus={handleSearchFocus}
              onBlur={handleSearchBlur}
              onKeyDown={handleKeyDown}
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth"
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onSearchChange('')}
                className="absolute right-2"
                iconName="X"
              />
            )}
          </div>
          
          {/* Search Suggestions */}
          {showSuggestions && searchSuggestions?.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-md shadow-elevated z-110">
              <div className="py-1">
                {searchSuggestions?.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="flex items-center space-x-3 w-full px-3 py-2 text-sm text-popover-foreground hover:bg-muted transition-hover"
                  >
                    <Icon name={suggestion?.icon} size={16} className="text-muted-foreground" />
                    <span>{suggestion?.value}</span>
                    <span className="text-xs text-muted-foreground capitalize ml-auto">
                      {suggestion?.type}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onExport('csv')}
            iconName="Download"
          >
            Export
          </Button>
          
          <div className="relative group">
            <Button
              variant="outline"
              size="sm"
              iconName="MoreHorizontal"
            />
            
            <div className="absolute top-full right-0 mt-1 w-48 bg-popover border border-border rounded-md shadow-elevated opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-smooth z-110">
              <div className="py-1">
                {exportOptions?.map((option) => (
                  <button
                    key={option?.value}
                    onClick={() => onExport(option?.value)}
                    className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-popover-foreground hover:bg-muted transition-hover"
                  >
                    <Icon name={option?.icon} size={16} />
                    <span>{option?.label}</span>
                  </button>
                ))}
                <div className="border-t border-border my-1"></div>
                <button className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-popover-foreground hover:bg-muted transition-hover">
                  <Icon name="Settings" size={16} />
                  <span>Column Settings</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Filter Chips */}
      {activeFilterChips?.length > 0 && (
        <div className="flex items-center space-x-2 mb-4">
          <span className="text-sm text-muted-foreground">Filters:</span>
          <div className="flex flex-wrap gap-2">
            {activeFilterChips?.map((chip) => (
              <div
                key={chip?.id}
                className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${chip?.color}`}
              >
                <span>{chip?.label}</span>
                <button
                  onClick={() => removeFilterChip(chip)}
                  className="hover:bg-black/10 rounded-full p-0.5 transition-hover"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-xs"
          >
            Clear All
          </Button>
        </div>
      )}
      {/* Results Summary */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <div>
          Showing {filteredCount} of {totalCount} subscriptions
          {searchQuery && (
            <span> for "{searchQuery}"</span>
          )}
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={16} />
            <span>{activeFilterChips?.length} filter{activeFilterChips?.length !== 1 ? 's' : ''} applied</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span>Real-time sync</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchAndFilterBar;