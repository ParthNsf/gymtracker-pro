import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import FilterSidebar from './components/FilterSidebar';
import MetricsPanel from './components/MetricsPanel';
import VisualizationArea from './components/VisualizationArea';
import DashboardCustomizer from './components/DashboardCustomizer';
import ExportModal from './components/ExportModal';

const SubscriptionAnalyticsReporting = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isFilterCollapsed, setIsFilterCollapsed] = useState(false);
  const [isMetricsCollapsed, setIsMetricsCollapsed] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);

  const [filters, setFilters] = useState({
    dateRange: { start: '', end: '' },
    subscriptionType: 'all',
    paymentMethod: 'all',
    acquisitionChannel: 'all',
    staffMember: 'all',
    includeExpired: false,
    includePending: true,
    includeActive: true
  });

  // Auto-refresh functionality
  useEffect(() => {
    if (!isAutoRefresh) return;

    const interval = setInterval(() => {
      setLastRefresh(new Date());
    }, 300000); // 5 minutes

    return () => clearInterval(interval);
  }, [isAutoRefresh]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.ctrlKey || e?.metaKey) {
        switch (e?.key) {
          case 'r':
            e?.preventDefault();
            handleRefreshData();
            break;
          case 'e':
            e?.preventDefault();
            setIsExportModalOpen(true);
            break;
          case 'd':
            e?.preventDefault();
            setIsCustomizerOpen(true);
            break;
          case 'f':
            e?.preventDefault();
            setIsFilterCollapsed(!isFilterCollapsed);
            break;
          default:
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isFilterCollapsed]);

  const handleSidebarToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSidebarCollapse = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleFilterToggle = () => {
    setIsFilterCollapsed(!isFilterCollapsed);
  };

  const handleMetricsToggle = () => {
    setIsMetricsCollapsed(!isMetricsCollapsed);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setLastRefresh(new Date());
  };

  const handleRefreshData = () => {
    setLastRefresh(new Date());
    // Mock data refresh
    console.log('Refreshing analytics data...');
  };

  const handleSaveLayout = (layoutConfig) => {
    console.log('Saving layout configuration:', layoutConfig);
    // Mock save to localStorage or API
  };

  const handleExport = (exportConfig) => {
    console.log('Exporting report with config:', exportConfig);
    // Mock export functionality
  };

  const getMainContentWidth = () => {
    let width = 'flex-1';
    if (isFilterCollapsed && isMetricsCollapsed) {
      width = 'w-full';
    } else if (isFilterCollapsed || isMetricsCollapsed) {
      width = 'flex-1';
    }
    return width;
  };

  return (
    <>
      <Helmet>
        <title>Subscription Analytics & Reporting - GymTracker Pro</title>
        <meta name="description" content="Comprehensive business intelligence interface providing deep insights into subscription trends, revenue patterns, and operational performance with advanced visualization capabilities." />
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

        <main className={`transition-all duration-300 ${
          isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-72'
        } pt-16`}>
          {/* Page Header */}
          <div className="bg-card border-b border-border">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Subscription Analytics & Reporting</h1>
                  <p className="text-muted-foreground mt-1">
                    Comprehensive business intelligence and performance insights
                  </p>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="Clock" size={16} />
                    <span>Last updated: {lastRefresh?.toLocaleTimeString()}</span>
                    <div className={`w-2 h-2 rounded-full ${isAutoRefresh ? 'bg-success animate-pulse' : 'bg-muted'}`} />
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsAutoRefresh(!isAutoRefresh)}
                    iconName={isAutoRefresh ? "Pause" : "Play"}
                    title={isAutoRefresh ? "Pause auto-refresh" : "Enable auto-refresh"}
                  />
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRefreshData}
                    iconName="RefreshCw"
                    title="Refresh data (Ctrl+R)"
                  />
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsCustomizerOpen(true)}
                    iconName="Layout"
                    title="Customize dashboard (Ctrl+D)"
                  />
                  
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => setIsExportModalOpen(true)}
                    iconName="Download"
                    iconPosition="left"
                    title="Export report (Ctrl+E)"
                  >
                    Export
                  </Button>
                </div>
              </div>

              {/* Quick Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <Icon name="DollarSign" size={16} className="text-success" />
                    <span className="text-sm text-muted-foreground">Total Revenue</span>
                  </div>
                  <div className="text-lg font-semibold text-foreground mt-1">$45,280</div>
                  <div className="text-xs text-success">+12.5% vs last month</div>
                </div>
                
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={16} className="text-primary" />
                    <span className="text-sm text-muted-foreground">Active Subs</span>
                  </div>
                  <div className="text-lg font-semibold text-foreground mt-1">1,247</div>
                  <div className="text-xs text-success">+8.3% vs last month</div>
                </div>
                
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <Icon name="TrendingDown" size={16} className="text-warning" />
                    <span className="text-sm text-muted-foreground">Churn Rate</span>
                  </div>
                  <div className="text-lg font-semibold text-foreground mt-1">3.2%</div>
                  <div className="text-xs text-success">-0.8% vs last month</div>
                </div>
                
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <Icon name="Target" size={16} className="text-accent" />
                    <span className="text-sm text-muted-foreground">Avg. LTV</span>
                  </div>
                  <div className="text-lg font-semibold text-foreground mt-1">$1,850</div>
                  <div className="text-xs text-success">+15.2% vs last month</div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Dashboard Layout */}
          <div className="flex h-[calc(100vh-200px)]">
            {/* Filter Sidebar */}
            <FilterSidebar
              isCollapsed={isFilterCollapsed}
              onToggleCollapse={handleFilterToggle}
              filters={filters}
              onFiltersChange={handleFiltersChange}
            />

            {/* Main Visualization Area */}
            <div className={`${getMainContentWidth()} p-6`}>
              <VisualizationArea />
            </div>

            {/* Metrics Panel */}
            <MetricsPanel
              isCollapsed={isMetricsCollapsed}
              onToggleCollapse={handleMetricsToggle}
            />
          </div>

          {/* Keyboard Shortcuts Help */}
          <div className="fixed bottom-4 right-4 z-50">
            <div className="bg-card border border-border rounded-lg p-3 shadow-elevated">
              <div className="text-xs text-muted-foreground space-y-1">
                <div className="font-medium mb-2">Keyboard Shortcuts:</div>
                <div><kbd className="px-1 py-0.5 bg-muted rounded text-xs">Ctrl+R</kbd> Refresh</div>
                <div><kbd className="px-1 py-0.5 bg-muted rounded text-xs">Ctrl+E</kbd> Export</div>
                <div><kbd className="px-1 py-0.5 bg-muted rounded text-xs">Ctrl+D</kbd> Customize</div>
                <div><kbd className="px-1 py-0.5 bg-muted rounded text-xs">Ctrl+F</kbd> Toggle Filters</div>
              </div>
            </div>
          </div>
        </main>

        {/* Modals */}
        <DashboardCustomizer
          isOpen={isCustomizerOpen}
          onClose={() => setIsCustomizerOpen(false)}
          onSaveLayout={handleSaveLayout}
        />

        <ExportModal
          isOpen={isExportModalOpen}
          onClose={() => setIsExportModalOpen(false)}
          onExport={handleExport}
        />
      </div>
    </>
  );
};

export default SubscriptionAnalyticsReporting;