import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SystemStatus = () => {
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);

  const systemComponents = [
    {
      name: 'Payment Gateway',
      status: 'operational',
      uptime: '99.9%',
      lastCheck: new Date(Date.now() - 120000),
      description: 'Stripe & PayPal integration'
    },
    {
      name: 'Database',
      status: 'operational',
      uptime: '100%',
      lastCheck: new Date(Date.now() - 60000),
      description: 'Primary MySQL cluster'
    },
    {
      name: 'Backup System',
      status: 'warning',
      uptime: '98.5%',
      lastCheck: new Date(Date.now() - 300000),
      description: 'Last backup: 2 hours ago'
    },
    {
      name: 'Email Service',
      status: 'operational',
      uptime: '99.8%',
      lastCheck: new Date(Date.now() - 180000),
      description: 'SendGrid integration'
    },
    {
      name: 'SMS Notifications',
      status: 'maintenance',
      uptime: '95.2%',
      lastCheck: new Date(Date.now() - 900000),
      description: 'Scheduled maintenance'
    },
    {
      name: 'API Gateway',
      status: 'operational',
      uptime: '99.9%',
      lastCheck: new Date(Date.now() - 90000),
      description: 'External integrations'
    }
  ];

  const integrationStatus = [
    {
      name: 'QuickBooks',
      status: 'connected',
      lastSync: new Date(Date.now() - 1800000),
      syncFrequency: 'Every 30 minutes'
    },
    {
      name: 'Mailchimp',
      status: 'connected',
      lastSync: new Date(Date.now() - 3600000),
      syncFrequency: 'Daily at 2 AM'
    },
    {
      name: 'Google Analytics',
      status: 'error',
      lastSync: new Date(Date.now() - 86400000),
      syncFrequency: 'Real-time'
    },
    {
      name: 'Slack Notifications',
      status: 'connected',
      lastSync: new Date(Date.now() - 300000),
      syncFrequency: 'Real-time'
    }
  ];

  useEffect(() => {
    if (isAutoRefresh) {
      const interval = setInterval(() => {
        setLastUpdate(new Date());
      }, 30000); // Update every 30 seconds

      return () => clearInterval(interval);
    }
  }, [isAutoRefresh]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': case'connected':
        return 'success';
      case 'warning':
        return 'warning';
      case 'error': case'disconnected':
        return 'error';
      case 'maintenance':
        return 'primary';
      default:
        return 'muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'operational': case'connected':
        return 'CheckCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'error': case'disconnected':
        return 'XCircle';
      case 'maintenance':
        return 'Settings';
      default:
        return 'Circle';
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 60) {
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return timestamp?.toLocaleDateString();
    }
  };

  return (
    <div className="space-y-6">
      {/* System Components */}
      <div className="bg-card border border-border rounded-lg shadow-subtle">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">System Status</h3>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${isAutoRefresh ? 'bg-success animate-pulse' : 'bg-muted'}`} />
                <span className="text-xs text-muted-foreground">
                  {isAutoRefresh ? 'Auto-refresh' : 'Manual'}
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsAutoRefresh(!isAutoRefresh)}
                iconName={isAutoRefresh ? "Pause" : "Play"}
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLastUpdate(new Date())}
                iconName="RefreshCw"
              />
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Last updated: {lastUpdate?.toLocaleTimeString()}
          </p>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 gap-4">
            {systemComponents?.map((component, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon 
                    name={getStatusIcon(component?.status)} 
                    size={20} 
                    className={`text-${getStatusColor(component?.status)}`}
                  />
                  <div>
                    <h4 className="font-medium text-foreground">{component?.name}</h4>
                    <p className="text-sm text-muted-foreground">{component?.description}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">{component?.uptime}</div>
                  <div className="text-xs text-muted-foreground">
                    Checked {formatTimestamp(component?.lastCheck)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Integration Status */}
      <div className="bg-card border border-border rounded-lg shadow-subtle">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Integration Status</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Third-party service connections
          </p>
        </div>
        
        <div className="p-6">
          <div className="space-y-4">
            {integrationStatus?.map((integration, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon 
                    name={getStatusIcon(integration?.status)} 
                    size={20} 
                    className={`text-${getStatusColor(integration?.status)}`}
                  />
                  <div>
                    <h4 className="font-medium text-foreground">{integration?.name}</h4>
                    <p className="text-sm text-muted-foreground">{integration?.syncFrequency}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground capitalize">
                    {integration?.status}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Last sync: {formatTimestamp(integration?.lastSync)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-6 border-t border-border">
          <Button variant="outline" fullWidth>
            <Icon name="Settings" size={16} className="mr-2" />
            Manage Integrations
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SystemStatus;