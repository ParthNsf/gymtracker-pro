import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import KPICard from './components/KPICard';
import SubscriptionChart from './components/SubscriptionChart';
import ActivityFeed from './components/ActivityFeed';
import FilterPanel from './components/FilterPanel';
import SystemStatus from './components/SystemStatus';
import QuickActions from './components/QuickActions';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ExecutiveDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: '30d',
    department: 'all',
    subscriptionType: 'all',
    paymentStatus: 'all'
  });
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Mock KPI data that would normally come from API
  const kpiData = [
    {
      title: 'Active Subscriptions',
      value: '378',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'Users',
      color: 'primary',
      subtitle: 'vs last month'
    },
    {
      title: 'Monthly Revenue',
      value: '$37,800',
      change: '+8.3%',
      changeType: 'positive',
      icon: 'DollarSign',
      color: 'success',
      subtitle: 'recurring revenue'
    },
    {
      title: 'Expiring Soon',
      value: '23',
      change: '-15.2%',
      changeType: 'negative',
      icon: 'AlertTriangle',
      color: 'warning',
      subtitle: 'next 7 days'
    },
    {
      title: 'Payment Issues',
      value: '5',
      change: '+2',
      changeType: 'negative',
      icon: 'CreditCard',
      color: 'error',
      subtitle: 'require attention'
    }
  ];

  const handleSidebarToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSidebarCollapse = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    console.log('Filters updated:', newFilters);
    // Here you would typically refetch data based on new filters
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
      setLastRefresh(new Date());
    }, 1500);
  };

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setLastRefresh(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.ctrlKey || e?.metaKey) {
        switch (e?.key) {
          case 'r':
            e?.preventDefault();
            handleRefresh();
            break;
          case 'n':
            e?.preventDefault();
            console.log('Navigate to add member');
            break;
          case 'p':
            e?.preventDefault();
            console.log('Navigate to payment processing');
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <Helmet>
        <title>Executive Dashboard - GymTracker Pro</title>
        <meta name="description" content="Comprehensive gym management dashboard with real-time metrics, subscription analytics, and operational oversight." />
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
          isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-72'
        }`}>
          <div className="p-6">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Executive Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                  Real-time gym operations and financial overview
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="hidden sm:flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="Clock" size={16} />
                  <span>Last updated: {lastRefresh?.toLocaleTimeString()}</span>
                </div>
                
                <Button
                  variant="outline"
                  onClick={handleRefresh}
                  loading={refreshing}
                  iconName="RefreshCw"
                >
                  Refresh
                </Button>
                
                <Button
                  variant="default"
                  iconName="Download"
                >
                  Export
                </Button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
              {kpiData?.map((kpi, index) => (
                <KPICard
                  key={index}
                  title={kpi?.title}
                  value={kpi?.value}
                  change={kpi?.change}
                  changeType={kpi?.changeType}
                  icon={kpi?.icon}
                  color={kpi?.color}
                  subtitle={kpi?.subtitle}
                  loading={refreshing}
                />
              ))}
            </div>

            {/* Main Dashboard Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">
              {/* Filter Panel */}
              <div className="xl:col-span-1">
                <FilterPanel onFiltersChange={handleFiltersChange} />
              </div>

              {/* Subscription Chart */}
              <div className="xl:col-span-2">
                <SubscriptionChart />
              </div>

              {/* Activity Feed */}
              <div className="xl:col-span-1">
                <ActivityFeed />
              </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Quick Actions */}
              <div className="xl:col-span-1">
                <QuickActions />
              </div>

              {/* System Status */}
              <div className="xl:col-span-2">
                <SystemStatus />
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center space-x-4">
                  <span>© {new Date()?.getFullYear()} GymTracker Pro</span>
                  <span>•</span>
                  <span>Version 2.1.0</span>
                  <span>•</span>
                  <span>All systems operational</span>
                </div>
                
                <div className="flex items-center space-x-4 mt-2 sm:mt-0">
                  <span>Keyboard shortcuts: Ctrl+R (Refresh), Ctrl+N (New Member)</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default ExecutiveDashboard;