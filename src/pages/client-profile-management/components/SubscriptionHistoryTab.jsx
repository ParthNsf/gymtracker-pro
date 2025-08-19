import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SubscriptionHistoryTab = ({ client, onAddSubscription }) => {
  const [selectedSubscription, setSelectedSubscription] = useState(null);

  const subscriptionHistory = [
    {
      id: 1,
      type: 'Premium Annual',
      startDate: '2024-01-15',
      endDate: '2025-01-14',
      status: 'active',
      amount: 1200,
      paymentMethod: 'Credit Card',
      renewalDate: '2025-01-14',
      autoRenew: true,
      notes: 'Upgraded from monthly plan'
    },
    {
      id: 2,
      type: 'Basic Monthly',
      startDate: '2023-10-01',
      endDate: '2024-01-14',
      status: 'completed',
      amount: 50,
      paymentMethod: 'Bank Transfer',
      renewalDate: null,
      autoRenew: false,
      notes: 'Initial membership'
    },
    {
      id: 3,
      type: 'Premium Monthly',
      startDate: '2023-06-15',
      endDate: '2023-09-30',
      status: 'cancelled',
      amount: 80,
      paymentMethod: 'Credit Card',
      renewalDate: null,
      autoRenew: false,
      notes: 'Cancelled due to relocation'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success text-success-foreground';
      case 'expired':
        return 'bg-error text-error-foreground';
      case 'pending':
        return 'bg-warning text-warning-foreground';
      case 'cancelled':
        return 'bg-muted-foreground text-background';
      case 'completed':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return 'CheckCircle';
      case 'expired':
        return 'XCircle';
      case 'pending':
        return 'Clock';
      case 'cancelled':
        return 'Ban';
      case 'completed':
        return 'Check';
      default:
        return 'Circle';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const calculateDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 30) {
      return `${diffDays} days`;
    } else if (diffDays < 365) {
      const months = Math.floor(diffDays / 30);
      return `${months} month${months > 1 ? 's' : ''}`;
    } else {
      const years = Math.floor(diffDays / 365);
      return `${years} year${years > 1 ? 's' : ''}`;
    }
  };

  if (!client) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Icon name="CreditCard" size={48} className="mx-auto mb-3 text-muted-foreground" />
          <p className="text-muted-foreground">Select a client to view subscription history</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Subscription History</h2>
          <p className="text-muted-foreground">Complete subscription timeline for {client?.name}</p>
        </div>
        <Button
          variant="default"
          iconName="Plus"
          iconPosition="left"
          onClick={onAddSubscription}
        >
          Add Subscription
        </Button>
      </div>
      {/* Current Subscription Summary */}
      <div className="bg-muted rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-foreground">Current Subscription</h3>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(client?.subscriptionStatus)}`}>
            {client?.subscriptionStatus?.charAt(0)?.toUpperCase() + client?.subscriptionStatus?.slice(1)}
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Plan Type</p>
            <p className="font-medium text-foreground">{client?.currentPlan || 'No active plan'}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Next Billing</p>
            <p className="font-medium text-foreground">
              {client?.nextBillingDate ? new Date(client.nextBillingDate)?.toLocaleDateString() : 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Monthly Rate</p>
            <p className="font-medium text-foreground">{formatCurrency(client?.monthlyRate || 0)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Auto Renew</p>
            <div className="flex items-center space-x-2">
              <Icon 
                name={client?.autoRenew ? "Check" : "X"} 
                size={16} 
                className={client?.autoRenew ? "text-success" : "text-error"} 
              />
              <span className="font-medium text-foreground">
                {client?.autoRenew ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Timeline */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Subscription Timeline</h3>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
          
          <div className="space-y-6">
            {subscriptionHistory?.map((subscription, index) => (
              <div key={subscription?.id} className="relative flex items-start space-x-4">
                {/* Timeline dot */}
                <div className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full border-4 border-card ${getStatusColor(subscription?.status)}`}>
                  <Icon name={getStatusIcon(subscription?.status)} size={20} />
                </div>
                
                {/* Content */}
                <div className="flex-1 bg-card border border-border rounded-lg p-4 shadow-subtle">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-foreground">{subscription?.type}</h4>
                      <p className="text-sm text-muted-foreground">
                        {new Date(subscription.startDate)?.toLocaleDateString()} - {new Date(subscription.endDate)?.toLocaleDateString()}
                        <span className="ml-2">({calculateDuration(subscription?.startDate, subscription?.endDate)})</span>
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(subscription?.status)}`}>
                      {subscription?.status?.charAt(0)?.toUpperCase() + subscription?.status?.slice(1)}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Amount</p>
                      <p className="font-medium text-foreground">{formatCurrency(subscription?.amount)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Payment Method</p>
                      <p className="font-medium text-foreground">{subscription?.paymentMethod}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Auto Renew</p>
                      <div className="flex items-center space-x-1">
                        <Icon 
                          name={subscription?.autoRenew ? "Check" : "X"} 
                          size={14} 
                          className={subscription?.autoRenew ? "text-success" : "text-error"} 
                        />
                        <span className="text-sm text-foreground">
                          {subscription?.autoRenew ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {subscription?.notes && (
                    <div className="bg-muted rounded-md p-3">
                      <p className="text-xs text-muted-foreground mb-1">Notes</p>
                      <p className="text-sm text-foreground">{subscription?.notes}</p>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                    <div className="flex items-center space-x-4">
                      {subscription?.renewalDate && (
                        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                          <Icon name="Calendar" size={12} />
                          <span>Renewal: {new Date(subscription.renewalDate)?.toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Eye"
                        onClick={() => setSelectedSubscription(subscription)}
                      >
                        View Details
                      </Button>
                      {subscription?.status === 'active' && (
                        <Button
                          variant="outline"
                          size="sm"
                          iconName="Edit"
                        >
                          Modify
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-6 border-t border-border">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Calendar" size={20} className="text-primary" />
            <h4 className="font-medium text-foreground">Total Duration</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">2.5 Years</p>
          <p className="text-xs text-muted-foreground">Member since 2023</p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="DollarSign" size={20} className="text-success" />
            <h4 className="font-medium text-foreground">Total Spent</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">{formatCurrency(1330)}</p>
          <p className="text-xs text-muted-foreground">Across all subscriptions</p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="RotateCcw" size={20} className="text-secondary" />
            <h4 className="font-medium text-foreground">Renewals</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">3</p>
          <p className="text-xs text-muted-foreground">Successful renewals</p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={20} className="text-accent" />
            <h4 className="font-medium text-foreground">Avg Monthly</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">{formatCurrency(67)}</p>
          <p className="text-xs text-muted-foreground">Average monthly spend</p>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionHistoryTab;