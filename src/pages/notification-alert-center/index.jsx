import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import NotificationQueue from './components/NotificationQueue';
import TemplateLibrary from './components/TemplateLibrary';
import DeliveryAnalytics from './components/DeliveryAnalytics';
import SystemIntegrations from './components/SystemIntegrations';

const NotificationAlertCenter = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('queue');
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const handleMenuToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSidebarClose = () => {
    setIsSidebarOpen(false);
  };

  const handleSidebarToggleCollapse = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const tabs = [
    { id: 'queue', label: 'Notification Queue', icon: 'Inbox', count: 23 },
    { id: 'templates', label: 'Template Library', icon: 'FileText', count: null },
    { id: 'analytics', label: 'Delivery Analytics', icon: 'BarChart3', count: null },
    { id: 'integrations', label: 'System Integrations', icon: 'Plug', count: 1 }
  ];

  const quickActions = [
    { label: 'Send Bulk Notification', icon: 'Send', action: 'bulk-send' },
    { label: 'Create Template', icon: 'Plus', action: 'create-template' },
    { label: 'Schedule Campaign', icon: 'Calendar', action: 'schedule' },
    { label: 'Export Analytics', icon: 'Download', action: 'export' }
  ];

  const handleQuickAction = (action) => {
    console.log(`Executing quick action: ${action}`);
    // Handle quick actions
    switch (action) {
      case 'bulk-send': setActiveTab('queue');
        break;
      case 'create-template': setActiveTab('templates');
        break;
      case 'schedule': setActiveTab('queue');
        break;
      case 'export':
        setActiveTab('analytics');
        break;
      default:
        break;
    }
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'queue':
        return <NotificationQueue />;
      case 'templates':
        return <TemplateLibrary />;
      case 'analytics':
        return <DeliveryAnalytics />;
      case 'integrations':
        return <SystemIntegrations />;
      default:
        return <NotificationQueue />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onMenuToggle={handleMenuToggle}
        isMenuOpen={isSidebarOpen}
      />
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={handleSidebarClose}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleSidebarToggleCollapse}
      />
      <main className={`pt-16 transition-smooth ${
        isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-72'
      }`}>
        <div className="p-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Notification & Alert Center</h1>
                <p className="text-muted-foreground mt-2">
                  Centralized communication hub for managing automated notifications, system alerts, and client communications
                </p>
              </div>
              
              {/* Emergency Notification Button */}
              <div className="flex items-center space-x-3">
                <Button variant="outline" iconName="Settings" size="sm">
                  Settings
                </Button>
                <Button variant="destructive" iconName="AlertTriangle" size="sm">
                  Emergency Alert
                </Button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              {quickActions?.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAction(action?.action)}
                  className="p-4 bg-card border border-border rounded-lg hover:bg-muted transition-hover text-left"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon name={action?.icon} size={20} className="text-primary" />
                    </div>
                    <span className="font-medium text-foreground">{action?.label}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Tab Navigation */}
            <div className="border-b border-border">
              <nav className="flex space-x-8">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-hover ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.label}</span>
                    {tab?.count && (
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        activeTab === tab?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {tab?.count}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {renderActiveTab()}
          </div>

          {/* System Status Footer */}
          <div className="mt-8 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                  <span className="text-sm text-foreground">All systems operational</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Last updated: {new Date()?.toLocaleTimeString()}
                </div>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span>Email: 99.2% uptime</span>
                <span>SMS: 98.8% uptime</span>
                <span>Push: 99.5% uptime</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NotificationAlertCenter;