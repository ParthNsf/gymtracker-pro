import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import GeneralSettingsPanel from './components/GeneralSettingsPanel';
import SubscriptionTypesPanel from './components/SubscriptionTypesPanel';
import PaymentConfigPanel from './components/PaymentConfigPanel';
import NotificationTemplatesPanel from './components/NotificationTemplatesPanel';
import SystemMaintenancePanel from './components/SystemMaintenancePanel';

const SystemConfigurationSettings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [lastSaved, setLastSaved] = useState(new Date(Date.now() - 300000));
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const tabs = [
    {
      id: 'general',
      label: 'General Settings',
      icon: 'Settings',
      description: 'Basic gym information and system preferences'
    },
    {
      id: 'subscriptions',
      label: 'Subscription Types',
      icon: 'CreditCard',
      description: 'Manage membership plans and pricing'
    },
    {
      id: 'payments',
      label: 'Payment Configuration',
      icon: 'DollarSign',
      description: 'Payment processors and billing settings'
    },
    {
      id: 'notifications',
      label: 'Notification Templates',
      icon: 'Mail',
      description: 'Email, SMS, and push notification templates'
    },
    {
      id: 'maintenance',
      label: 'System Maintenance',
      icon: 'Tool',
      description: 'Backups, integrations, and system health'
    }
  ];

  const handleTabChange = (tabId) => {
    if (hasUnsavedChanges) {
      const confirmed = window.confirm('You have unsaved changes. Are you sure you want to switch tabs?');
      if (!confirmed) return;
    }
    setActiveTab(tabId);
    setHasUnsavedChanges(false);
  };

  const handleSave = (data) => {
    console.log('Saving configuration:', data);
    setHasUnsavedChanges(false);
    setLastSaved(new Date());
    
    // Show success notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-6 bg-success text-success-foreground px-4 py-2 rounded-lg shadow-elevated z-1000 animate-fade-in';
    notification.textContent = 'Settings saved successfully!';
    document.body?.appendChild(notification);
    
    setTimeout(() => {
      document.body?.removeChild(notification);
    }, 3000);
  };

  const handleSearch = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      setIsSearching(true);
      // Simulate search
      setTimeout(() => {
        setIsSearching(false);
        console.log('Searching for:', searchQuery);
      }, 1000);
    }
  };

  const handleKeyboardShortcuts = (e) => {
    if ((e?.ctrlKey || e?.metaKey) && e?.key === 's') {
      e?.preventDefault();
      // Trigger save for current panel
      console.log('Save shortcut triggered');
    }
    if ((e?.ctrlKey || e?.metaKey) && e?.key === 'f') {
      e?.preventDefault();
      document.querySelector('input[placeholder*="Search"]')?.focus();
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyboardShortcuts);
    return () => document.removeEventListener('keydown', handleKeyboardShortcuts);
  }, []);

  const filteredTabs = tabs?.filter(tab =>
    tab?.label?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    tab?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const renderActivePanel = () => {
    switch (activeTab) {
      case 'general':
        return <GeneralSettingsPanel onSave={handleSave} />;
      case 'subscriptions':
        return <SubscriptionTypesPanel onSave={handleSave} />;
      case 'payments':
        return <PaymentConfigPanel onSave={handleSave} />;
      case 'notifications':
        return <NotificationTemplatesPanel onSave={handleSave} />;
      case 'maintenance':
        return <SystemMaintenancePanel onSave={handleSave} />;
      default:
        return <GeneralSettingsPanel onSave={handleSave} />;
    }
  };

  return (
    <>
      <Helmet>
        <title>System Configuration & Settings - GymTracker Pro</title>
        <meta name="description" content="Comprehensive administrative interface for managing system-wide configurations, business rules, and operational parameters" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header 
          onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          isMenuOpen={isSidebarOpen}
        />
        
        <Sidebar 
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />

        <main className={`pt-16 transition-smooth ${
          isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-72'
        }`}>
          <div className="p-6">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-foreground">System Configuration & Settings</h1>
                  <p className="text-muted-foreground">
                    Manage system-wide configurations and operational parameters
                  </p>
                </div>
                
                <div className="flex items-center space-x-4">
                  {hasUnsavedChanges && (
                    <div className="flex items-center space-x-2 text-warning">
                      <Icon name="AlertCircle" size={16} />
                      <span className="text-sm">Unsaved changes</span>
                    </div>
                  )}
                  
                  <div className="text-sm text-muted-foreground">
                    Last saved: {lastSaved?.toLocaleTimeString()}
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="RotateCcw"
                    onClick={() => window.location?.reload()}
                  >
                    Reset All
                  </Button>
                </div>
              </div>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="max-w-md">
                <div className="relative">
                  <Icon 
                    name="Search" 
                    size={20} 
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
                  />
                  <input
                    type="text"
                    placeholder="Search settings... (Ctrl+F)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e?.target?.value)}
                    className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth"
                  />
                  {isSearching && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <Icon name="Loader2" size={16} className="animate-spin text-muted-foreground" />
                    </div>
                  )}
                </div>
              </form>
            </div>

            {/* Settings Navigation Tabs */}
            <div className="mb-8">
              <div className="border-b border-border">
                <nav className="flex space-x-8 overflow-x-auto">
                  {filteredTabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => handleTabChange(tab?.id)}
                      className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-hover ${
                        activeTab === tab?.id
                          ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                      }`}
                    >
                      <Icon name={tab?.icon} size={18} />
                      <span>{tab?.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
              
              {/* Tab Description */}
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  {tabs?.find(tab => tab?.id === activeTab)?.description}
                </p>
              </div>
            </div>

            {/* Settings Content */}
            <div className="bg-card border border-border rounded-lg">
              <div className="p-6">
                {renderActivePanel()}
              </div>
            </div>

            {/* Keyboard Shortcuts Help */}
            <div className="mt-8 p-4 bg-muted/30 rounded-lg">
              <h3 className="text-sm font-medium text-foreground mb-2">Keyboard Shortcuts</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-background border border-border rounded">Ctrl+S</kbd>
                  <span>Save current settings</span>
                </div>
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-background border border-border rounded">Ctrl+F</kbd>
                  <span>Focus search</span>
                </div>
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-background border border-border rounded">Esc</kbd>
                  <span>Close modals</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default SystemConfigurationSettings;