import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityFeed = () => {
  const [filter, setFilter] = useState('all');

  const activities = [
    {
      id: 1,
      type: 'subscription',
      action: 'New subscription created',
      user: 'John Smith',
      details: 'Annual Premium Membership',
      timestamp: new Date(Date.now() - 300000),
      icon: 'UserPlus',
      color: 'success'
    },
    {
      id: 2,
      type: 'payment',
      action: 'Payment processed',
      user: 'Sarah Johnson',
      details: '$99.00 - Monthly membership',
      timestamp: new Date(Date.now() - 900000),
      icon: 'CreditCard',
      color: 'primary'
    },
    {
      id: 3,
      type: 'expiration',
      action: 'Subscription expiring soon',
      user: 'Mike Wilson',
      details: 'Expires in 3 days',
      timestamp: new Date(Date.now() - 1800000),
      icon: 'AlertTriangle',
      color: 'warning'
    },
    {
      id: 4,
      type: 'renewal',
      action: 'Auto-renewal successful',
      user: 'Emily Davis',
      details: 'Quarterly membership renewed',
      timestamp: new Date(Date.now() - 3600000),
      icon: 'RefreshCw',
      color: 'success'
    },
    {
      id: 5,
      type: 'cancellation',
      action: 'Subscription cancelled',
      user: 'Robert Brown',
      details: 'Monthly membership',
      timestamp: new Date(Date.now() - 7200000),
      icon: 'UserMinus',
      color: 'error'
    },
    {
      id: 6,
      type: 'system',
      action: 'Backup completed',
      user: 'System',
      details: 'Daily backup successful',
      timestamp: new Date(Date.now() - 10800000),
      icon: 'Database',
      color: 'muted'
    }
  ];

  const filters = [
    { value: 'all', label: 'All Activities', count: activities?.length },
    { value: 'subscription', label: 'Subscriptions', count: activities?.filter(a => a?.type === 'subscription')?.length },
    { value: 'payment', label: 'Payments', count: activities?.filter(a => a?.type === 'payment')?.length },
    { value: 'system', label: 'System', count: activities?.filter(a => a?.type === 'system')?.length }
  ];

  const filteredActivities = filter === 'all' 
    ? activities 
    : activities?.filter(activity => activity?.type === filter);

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

  const getColorClasses = (color) => {
    const colorMap = {
      success: 'bg-success/10 text-success',
      primary: 'bg-primary/10 text-primary',
      warning: 'bg-warning/10 text-warning',
      error: 'bg-error/10 text-error',
      muted: 'bg-muted text-muted-foreground'
    };
    return colorMap?.[color] || colorMap?.muted;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
          <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {filters?.map((filterOption) => (
            <Button
              key={filterOption?.value}
              variant={filter === filterOption?.value ? "outline" : "ghost"}
              size="sm"
              onClick={() => setFilter(filterOption?.value)}
              className="text-xs"
            >
              {filterOption?.label}
              <span className="ml-1 px-1.5 py-0.5 bg-muted text-muted-foreground rounded-full text-xs">
                {filterOption?.count}
              </span>
            </Button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-4">
          {filteredActivities?.map((activity) => (
            <div key={activity?.id} className="flex items-start space-x-3 p-3 hover:bg-muted/50 rounded-lg transition-smooth">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${getColorClasses(activity?.color)}`}>
                <Icon name={activity?.icon} size={16} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-foreground truncate">
                    {activity?.action}
                  </p>
                  <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                    {formatTimestamp(activity?.timestamp)}
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground mt-1">
                  {activity?.user !== 'System' && (
                    <span className="font-medium">{activity?.user}</span>
                  )}
                  {activity?.user !== 'System' && activity?.details && ' - '}
                  {activity?.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="p-6 border-t border-border">
        <Button variant="outline" fullWidth>
          View All Activity
        </Button>
      </div>
    </div>
  );
};

export default ActivityFeed;