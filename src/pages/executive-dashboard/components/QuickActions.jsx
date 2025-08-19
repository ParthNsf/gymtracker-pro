import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  const [isProcessing, setIsProcessing] = useState({});

  const quickActions = [
    {
      id: 'add-member',
      title: 'Add New Member',
      description: 'Register a new gym member',
      icon: 'UserPlus',
      color: 'success',
      action: () => console.log('Navigate to add member'),
      shortcut: 'Ctrl+N'
    },
    {
      id: 'process-payment',
      title: 'Process Payment',
      description: 'Handle member payments',
      icon: 'CreditCard',
      color: 'primary',
      action: () => console.log('Navigate to payment processing'),
      shortcut: 'Ctrl+P'
    },
    {
      id: 'bulk-renewal',
      title: 'Bulk Renewals',
      description: 'Renew multiple subscriptions',
      icon: 'RefreshCw',
      color: 'accent',
      action: () => handleBulkAction('bulk-renewal'),
      badge: '23 pending'
    },
    {
      id: 'send-notifications',
      title: 'Send Notifications',
      description: 'Notify members about updates',
      icon: 'Bell',
      color: 'warning',
      action: () => handleBulkAction('send-notifications'),
      badge: '12 overdue'
    },
    {
      id: 'generate-report',
      title: 'Generate Report',
      description: 'Create financial reports',
      icon: 'FileText',
      color: 'secondary',
      action: () => handleBulkAction('generate-report'),
      shortcut: 'Ctrl+R'
    },
    {
      id: 'backup-data',
      title: 'Backup Data',
      description: 'Create system backup',
      icon: 'Database',
      color: 'muted',
      action: () => handleBulkAction('backup-data')
    }
  ];

  const handleBulkAction = async (actionId) => {
    setIsProcessing(prev => ({ ...prev, [actionId]: true }));
    
    // Simulate processing time
    setTimeout(() => {
      setIsProcessing(prev => ({ ...prev, [actionId]: false }));
      console.log(`${actionId} completed`);
    }, 2000);
  };

  const recentActions = [
    {
      action: 'Member registration',
      user: 'John Smith',
      timestamp: new Date(Date.now() - 300000),
      status: 'completed'
    },
    {
      action: 'Payment processed',
      user: 'Sarah Johnson',
      timestamp: new Date(Date.now() - 600000),
      status: 'completed'
    },
    {
      action: 'Bulk renewal',
      user: 'System',
      timestamp: new Date(Date.now() - 1200000),
      status: 'completed'
    }
  ];

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 60) {
      return `${minutes}m ago`;
    } else {
      const hours = Math.floor(diff / 3600000);
      return `${hours}h ago`;
    }
  };

  return (
    <div className="space-y-6">
      {/* Quick Actions Grid */}
      <div className="bg-card border border-border rounded-lg shadow-subtle">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Common tasks and operations
          </p>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-2 gap-4">
            {quickActions?.map((action) => (
              <Button
                key={action?.id}
                variant="outline"
                className="h-auto p-4 flex flex-col items-start space-y-2 hover:shadow-elevated transition-smooth relative"
                onClick={action?.action}
                disabled={isProcessing?.[action?.id]}
              >
                <div className="flex items-center justify-between w-full">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-lg bg-${action?.color}/10`}>
                    {isProcessing?.[action?.id] ? (
                      <Icon name="Loader2" size={20} className="animate-spin text-muted-foreground" />
                    ) : (
                      <Icon name={action?.icon} size={20} className={`text-${action?.color}`} />
                    )}
                  </div>
                  {action?.badge && (
                    <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                      {action?.badge}
                    </span>
                  )}
                </div>
                
                <div className="text-left w-full">
                  <h4 className="font-medium text-foreground text-sm">{action?.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{action?.description}</p>
                  {action?.shortcut && (
                    <div className="flex items-center mt-2">
                      <kbd className="px-2 py-1 bg-muted border border-border rounded text-xs text-muted-foreground">
                        {action?.shortcut}
                      </kbd>
                    </div>
                  )}
                </div>
              </Button>
            ))}
          </div>
        </div>
      </div>
      {/* Recent Actions */}
      <div className="bg-card border border-border rounded-lg shadow-subtle">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Recent Actions</h3>
            <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
          </div>
        </div>
        
        <div className="p-6">
          <div className="space-y-3">
            {recentActions?.map((action, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-success rounded-full" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{action?.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {action?.user !== 'System' ? `by ${action?.user}` : 'Automated'}
                    </p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">
                  {formatTimestamp(action?.timestamp)}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-6 border-t border-border">
          <Button variant="outline" fullWidth>
            View Action History
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;