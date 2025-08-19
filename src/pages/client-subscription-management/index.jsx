import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import FilterSidebar from './components/FilterSidebar';
import SearchAndFilterBar from './components/SearchAndFilterBar';
import BulkActionToolbar from './components/BulkActionToolbar';
import SubscriptionTable from './components/SubscriptionTable';
import ClientDetailsPanel from './components/ClientDetailsPanel';
import TablePagination from './components/TablePagination';

import Button from '../../components/ui/Button';

const ClientSubscriptionManagement = () => {
  // UI State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [isClientPanelOpen, setIsClientPanelOpen] = useState(false);

  // Data State
  const [subscriptions, setSubscriptions] = useState([]);
  const [filteredSubscriptions, setFilteredSubscriptions] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isProcessing, setBulkProcessing] = useState(false);

  // Filter and Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({});
  const [sortConfig, setSortConfig] = useState({ key: 'clientName', direction: 'asc' });

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);

  // Mock subscription data
  const mockSubscriptions = [
    {
      id: 1,
      clientName: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 123-4567",
      emergencyContact: "Jane Smith - +1 (555) 987-6543",
      subscriptionType: "monthly",
      status: "active",
      startDate: "2024-01-15",
      endDate: "2024-04-15",
      paymentStatus: "paid",
      amount: 89.99,
      lastActivity: "2 hours ago",
      joinDate: "2023-06-15"
    },
    {
      id: 2,
      clientName: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      phone: "+1 (555) 234-5678",
      emergencyContact: "Mike Johnson - +1 (555) 876-5432",
      subscriptionType: "quarterly",
      status: "active",
      startDate: "2024-02-01",
      endDate: "2024-05-01",
      paymentStatus: "paid",
      amount: 249.99,
      lastActivity: "1 day ago",
      joinDate: "2023-08-20"
    },
    {
      id: 3,
      clientName: "Mike Wilson",
      email: "mike.wilson@email.com",
      phone: "+1 (555) 345-6789",
      emergencyContact: "Lisa Wilson - +1 (555) 765-4321",
      subscriptionType: "annual",
      status: "expired",
      startDate: "2023-03-10",
      endDate: "2024-03-10",
      paymentStatus: "overdue",
      amount: 899.99,
      lastActivity: "1 week ago",
      joinDate: "2023-03-10"
    },
    {
      id: 4,
      clientName: "Emily Davis",
      email: "emily.davis@email.com",
      phone: "+1 (555) 456-7890",
      emergencyContact: "Tom Davis - +1 (555) 654-3210",
      subscriptionType: "monthly",
      status: "pending",
      startDate: "2024-03-20",
      endDate: "2024-04-20",
      paymentStatus: "pending",
      amount: 89.99,
      lastActivity: "3 days ago",
      joinDate: "2024-03-20"
    },
    {
      id: 5,
      clientName: "David Brown",
      email: "david.brown@email.com",
      phone: "+1 (555) 567-8901",
      emergencyContact: "Mary Brown - +1 (555) 543-2109",
      subscriptionType: "quarterly",
      status: "suspended",
      startDate: "2024-01-05",
      endDate: "2024-04-05",
      paymentStatus: "overdue",
      amount: 249.99,
      lastActivity: "5 days ago",
      joinDate: "2023-11-05"
    },
    {
      id: 6,
      clientName: "Lisa Anderson",
      email: "lisa.anderson@email.com",
      phone: "+1 (555) 678-9012",
      emergencyContact: "Robert Anderson - +1 (555) 432-1098",
      subscriptionType: "annual",
      status: "active",
      startDate: "2024-01-01",
      endDate: "2025-01-01",
      paymentStatus: "paid",
      amount: 899.99,
      lastActivity: "4 hours ago",
      joinDate: "2023-01-01"
    }
  ];

  // Initialize data
  useEffect(() => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setSubscriptions(mockSubscriptions);
      setFilteredSubscriptions(mockSubscriptions);
      setIsLoading(false);
    }, 1000);
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = [...subscriptions];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered?.filter(subscription =>
        subscription?.clientName?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        subscription?.email?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        subscription?.subscriptionType?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        subscription?.status?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Apply status filter
    if (filters?.status?.length) {
      filtered = filtered?.filter(subscription =>
        filters?.status?.includes(subscription?.status)
      );
    }

    // Apply subscription type filter
    if (filters?.subscriptionType?.length) {
      filtered = filtered?.filter(subscription =>
        filters?.subscriptionType?.includes(subscription?.subscriptionType)
      );
    }

    // Apply payment status filter
    if (filters?.paymentStatus?.length) {
      filtered = filtered?.filter(subscription =>
        filters?.paymentStatus?.includes(subscription?.paymentStatus)
      );
    }

    // Apply date range filter
    if (filters?.dateRange && filters?.dateRange !== 'all') {
      const now = new Date();
      const filterDate = new Date();

      switch (filters?.dateRange) {
        case 'today':
          filterDate?.setHours(0, 0, 0, 0);
          break;
        case 'week':
          filterDate?.setDate(now?.getDate() - 7);
          break;
        case 'month':
          filterDate?.setMonth(now?.getMonth() - 1);
          break;
        case 'quarter':
          filterDate?.setMonth(now?.getMonth() - 3);
          break;
        default:
          break;
      }

      if (filters?.dateRange !== 'custom') {
        filtered = filtered?.filter(subscription => {
          const subscriptionDate = new Date(subscription.startDate);
          return subscriptionDate >= filterDate;
        });
      }
    }

    // Apply custom date range
    if (filters?.startDate && filters?.endDate) {
      filtered = filtered?.filter(subscription => {
        const subscriptionDate = new Date(subscription.startDate);
        return subscriptionDate >= new Date(filters.startDate) &&
               subscriptionDate <= new Date(filters.endDate);
      });
    }

    // Apply sorting
    if (sortConfig?.key) {
      filtered?.sort((a, b) => {
        let aValue = a?.[sortConfig?.key];
        let bValue = b?.[sortConfig?.key];

        // Handle date sorting
        if (sortConfig?.key?.includes('Date')) {
          aValue = new Date(aValue);
          bValue = new Date(bValue);
        }

        // Handle numeric sorting
        if (sortConfig?.key === 'amount') {
          aValue = parseFloat(aValue);
          bValue = parseFloat(bValue);
        }

        if (aValue < bValue) {
          return sortConfig?.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig?.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    setFilteredSubscriptions(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  }, [subscriptions, searchQuery, filters, sortConfig]);

  // Pagination logic
  const totalPages = Math.ceil(filteredSubscriptions?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedSubscriptions = filteredSubscriptions?.slice(startIndex, startIndex + itemsPerPage);

  // Event handlers
  const handleSidebarToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSidebarCollapse = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({});
    setSearchQuery('');
  };

  const handleSavePreset = (name, filterData) => {
    console.log('Saving preset:', name, filterData);
    // Here you would typically save to localStorage or API
  };

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig?.key === key && prevConfig?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSelectionChange = (id, checked) => {
    setSelectedItems(prev =>
      checked
        ? [...prev, id]
        : prev?.filter(item => item !== id)
    );
  };

  const handleSelectAll = (checked) => {
    setSelectedItems(checked ? paginatedSubscriptions?.map(sub => sub?.id) : []);
  };

  const handleRowClick = (subscription) => {
    setSelectedClient(subscription);
    setIsClientPanelOpen(true);
  };

  const handleQuickAction = (action, subscription) => {
    console.log(`Quick action: ${action}`, subscription);
    
    switch (action) {
      case 'edit':
        setSelectedClient(subscription);
        setIsClientPanelOpen(true);
        break;
      case 'renew':
        // Handle renewal logic
        break;
      case 'more':
        // Show more actions menu
        break;
      default:
        break;
    }
  };

  const handleBulkAction = useCallback((action, details) => {
    setBulkProcessing(true);
    console.log('Bulk action:', action, details, 'Items:', selectedItems);
    
    // Simulate processing
    setTimeout(() => {
      setBulkProcessing(false);
      setSelectedItems([]);
      
      // Here you would typically update the data based on the action
      switch (action) {
        case 'update-status':
          console.log(`Updating ${selectedItems?.length} subscriptions to status: ${details?.status}`);
          break;
        case 'renew-subscriptions':
          console.log(`Renewing ${selectedItems?.length} subscriptions for ${details?.period}`);
          break;
        case 'send-notifications':
          console.log(`Sending ${details?.template} notifications to ${selectedItems?.length} clients`);
          break;
        case 'update-payment-status':
          console.log(`Updating payment status to ${details?.paymentStatus} for ${selectedItems?.length} subscriptions`);
          break;
        case 'export-data':
          console.log(`Exporting ${selectedItems?.length} subscriptions`);
          break;
        case 'delete-subscriptions':
          console.log(`Deleting ${selectedItems?.length} subscriptions`);
          break;
        default:
          break;
      }
    }, 2000);
  }, [selectedItems]);

  const handleClearSelection = () => {
    setSelectedItems([]);
  };

  const handleClientUpdate = (updatedClient) => {
    setSubscriptions(prev =>
      prev?.map(sub => sub?.id === updatedClient?.id ? updatedClient : sub)
    );
    setSelectedClient(updatedClient);
  };

  const handleExport = (format) => {
    console.log(`Exporting data in ${format} format`);
    // Here you would typically trigger the export
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  return (
    <>
      <Helmet>
        <title>Client Subscription Management - GymTracker Pro</title>
        <meta name="description" content="Comprehensive client subscription lifecycle management with advanced bulk processing capabilities for high-volume gym operations." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header 
          onMenuToggle={handleSidebarToggle}
          isMenuOpen={isSidebarOpen}
        />
        
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={handleSidebarCollapse}
        />

        <main className={`pt-16 transition-smooth ${
          isSidebarCollapsed ? 'lg:pl-16' : 'lg:pl-72'
        }`}>
          <div className="flex h-[calc(100vh-4rem)]">
            {/* Filter Sidebar */}
            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              onSavePreset={handleSavePreset}
            />

            {/* Main Content */}
            <div className={`flex-1 flex flex-col overflow-hidden ${
              isClientPanelOpen ? 'mr-96' : ''
            }`}>
              <div className="p-6 border-b border-border bg-card">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">Client Subscription Management</h1>
                    <p className="text-muted-foreground mt-1">
                      Manage client subscriptions, track payments, and monitor membership status
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      iconName="Plus"
                      onClick={() => console.log('Add new subscription')}
                    >
                      Add Subscription
                    </Button>
                    
                    <Button
                      variant="outline"
                      iconName="Upload"
                      onClick={() => console.log('Import subscriptions')}
                    >
                      Import
                    </Button>
                    
                    <Button
                      variant={isClientPanelOpen ? "secondary" : "outline"}
                      iconName={isClientPanelOpen ? "PanelRightClose" : "PanelRightOpen"}
                      onClick={() => setIsClientPanelOpen(!isClientPanelOpen)}
                    >
                      {isClientPanelOpen ? 'Hide' : 'Show'} Details
                    </Button>
                  </div>
                </div>

                <SearchAndFilterBar
                  searchQuery={searchQuery}
                  onSearchChange={handleSearchChange}
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onExport={handleExport}
                  totalCount={subscriptions?.length}
                  filteredCount={filteredSubscriptions?.length}
                />

                <BulkActionToolbar
                  selectedCount={selectedItems?.length}
                  onBulkAction={handleBulkAction}
                  onClearSelection={handleClearSelection}
                  isProcessing={isProcessing}
                />
              </div>

              <div className="flex-1 overflow-auto p-6">
                {isLoading ? (
                  <div className="flex items-center justify-center h-64">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-muted-foreground">Loading subscriptions...</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <SubscriptionTable
                      subscriptions={paginatedSubscriptions}
                      selectedItems={selectedItems}
                      onSelectionChange={handleSelectionChange}
                      onSelectAll={handleSelectAll}
                      onRowClick={handleRowClick}
                      onQuickAction={handleQuickAction}
                      sortConfig={sortConfig}
                      onSort={handleSort}
                    />

                    <TablePagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      totalItems={filteredSubscriptions?.length}
                      itemsPerPage={itemsPerPage}
                      onPageChange={handlePageChange}
                      onItemsPerPageChange={handleItemsPerPageChange}
                      isLoading={isLoading}
                    />
                  </>
                )}
              </div>
            </div>

            {/* Client Details Panel */}
            {isClientPanelOpen && (
              <ClientDetailsPanel
                client={selectedClient}
                onClose={() => setIsClientPanelOpen(false)}
                onUpdate={handleClientUpdate}
              />
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default ClientSubscriptionManagement;