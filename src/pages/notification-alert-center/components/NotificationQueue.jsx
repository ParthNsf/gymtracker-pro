import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const NotificationQueue = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      recipient: "John Smith",
      email: "john.smith@email.com",
      messageType: "Subscription Renewal",
      status: "pending",
      scheduledTime: new Date(Date.now() + 3600000),
      retryAttempts: 0,
      priority: "high",
      template: "renewal-reminder",
      channel: "email"
    },
    {
      id: 2,
      recipient: "Sarah Johnson",
      email: "sarah.j@email.com",
      messageType: "Payment Reminder",
      status: "sent",
      scheduledTime: new Date(Date.now() - 1800000),
      retryAttempts: 1,
      priority: "medium",
      template: "payment-due",
      channel: "sms"
    },
    {
      id: 3,
      recipient: "Mike Wilson",
      email: "mike.wilson@email.com",
      messageType: "Welcome Message",
      status: "failed",
      scheduledTime: new Date(Date.now() - 7200000),
      retryAttempts: 3,
      priority: "low",
      template: "welcome-new-member",
      channel: "email"
    },
    {
      id: 4,
      recipient: "Emma Davis",
      email: "emma.davis@email.com",
      messageType: "Class Reminder",
      status: "delivered",
      scheduledTime: new Date(Date.now() - 3600000),
      retryAttempts: 0,
      priority: "medium",
      template: "class-notification",
      channel: "push"
    },
    {
      id: 5,
      recipient: "Alex Brown",
      email: "alex.brown@email.com",
      messageType: "Subscription Expiry",
      status: "pending",
      scheduledTime: new Date(Date.now() + 7200000),
      retryAttempts: 0,
      priority: "high",
      template: "expiry-warning",
      channel: "email"
    }
  ]);

  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('scheduledTime');
  const [sortOrder, setSortOrder] = useState('desc');

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'sent', label: 'Sent' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'failed', label: 'Failed' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'Subscription Renewal', label: 'Subscription Renewal' },
    { value: 'Payment Reminder', label: 'Payment Reminder' },
    { value: 'Welcome Message', label: 'Welcome Message' },
    { value: 'Class Reminder', label: 'Class Reminder' },
    { value: 'Subscription Expiry', label: 'Subscription Expiry' }
  ];

  const sortOptions = [
    { value: 'scheduledTime', label: 'Scheduled Time' },
    { value: 'recipient', label: 'Recipient' },
    { value: 'status', label: 'Status' },
    { value: 'priority', label: 'Priority' }
  ];

  const filteredNotifications = notifications?.filter(notification => {
    const matchesStatus = filterStatus === 'all' || notification?.status === filterStatus;
    const matchesType = filterType === 'all' || notification?.messageType === filterType;
    const matchesSearch = notification?.recipient?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         notification?.email?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    return matchesStatus && matchesType && matchesSearch;
  })?.sort((a, b) => {
    const aValue = a?.[sortBy];
    const bValue = b?.[sortBy];
    const multiplier = sortOrder === 'asc' ? 1 : -1;
    
    if (sortBy === 'scheduledTime') {
      return (new Date(aValue) - new Date(bValue)) * multiplier;
    }
    return aValue?.localeCompare(bValue) * multiplier;
  });

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedNotifications(filteredNotifications?.map(n => n?.id));
    } else {
      setSelectedNotifications([]);
    }
  };

  const handleSelectNotification = (id, checked) => {
    if (checked) {
      setSelectedNotifications([...selectedNotifications, id]);
    } else {
      setSelectedNotifications(selectedNotifications?.filter(nId => nId !== id));
    }
  };

  const handleBulkAction = (action) => {
    console.log(`Performing ${action} on notifications:`, selectedNotifications);
    // Simulate bulk action
    if (action === 'send') {
      setNotifications(prev => prev?.map(n => 
        selectedNotifications?.includes(n?.id) 
          ? { ...n, status: 'sent', scheduledTime: new Date() }
          : n
      ));
    } else if (action === 'delete') {
      setNotifications(prev => prev?.filter(n => !selectedNotifications?.includes(n?.id)));
    } else if (action === 'reschedule') {
      setNotifications(prev => prev?.map(n => 
        selectedNotifications?.includes(n?.id) 
          ? { ...n, scheduledTime: new Date(Date.now() + 3600000), status: 'pending' }
          : n
      ));
    }
    setSelectedNotifications([]);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-warning text-warning-foreground';
      case 'sent': return 'bg-primary text-primary-foreground';
      case 'delivered': return 'bg-success text-success-foreground';
      case 'failed': return 'bg-error text-error-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const formatTime = (date) => {
    return new Date(date)?.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Notification Queue</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Manage pending and sent notifications
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" iconName="RefreshCw" size="sm">
              Refresh
            </Button>
            <Button variant="default" iconName="Plus" size="sm">
              New Notification
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <Input
            type="search"
            placeholder="Search recipients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
          />
          <Select
            options={statusOptions}
            value={filterStatus}
            onChange={setFilterStatus}
            placeholder="Filter by status"
          />
          <Select
            options={typeOptions}
            value={filterType}
            onChange={setFilterType}
            placeholder="Filter by type"
          />
          <div className="flex items-center space-x-2">
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={setSortBy}
              placeholder="Sort by"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              iconName={sortOrder === 'asc' ? 'ArrowUp' : 'ArrowDown'}
            />
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedNotifications?.length > 0 && (
          <div className="flex items-center justify-between p-3 bg-muted rounded-md mb-4">
            <span className="text-sm text-foreground">
              {selectedNotifications?.length} notification(s) selected
            </span>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkAction('send')}
                iconName="Send"
              >
                Send Now
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkAction('reschedule')}
                iconName="Clock"
              >
                Reschedule
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleBulkAction('delete')}
                iconName="Trash2"
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="p-3 text-left">
                <Checkbox
                  checked={selectedNotifications?.length === filteredNotifications?.length && filteredNotifications?.length > 0}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                />
              </th>
              <th className="p-3 text-left text-sm font-medium text-foreground">Recipient</th>
              <th className="p-3 text-left text-sm font-medium text-foreground">Type</th>
              <th className="p-3 text-left text-sm font-medium text-foreground">Status</th>
              <th className="p-3 text-left text-sm font-medium text-foreground">Channel</th>
              <th className="p-3 text-left text-sm font-medium text-foreground">Scheduled</th>
              <th className="p-3 text-left text-sm font-medium text-foreground">Retries</th>
              <th className="p-3 text-left text-sm font-medium text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredNotifications?.map((notification) => (
              <tr key={notification?.id} className="border-b border-border hover:bg-muted/50">
                <td className="p-3">
                  <Checkbox
                    checked={selectedNotifications?.includes(notification?.id)}
                    onChange={(e) => handleSelectNotification(notification?.id, e?.target?.checked)}
                  />
                </td>
                <td className="p-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${getPriorityColor(notification?.priority)}`} />
                    <div>
                      <div className="font-medium text-foreground">{notification?.recipient}</div>
                      <div className="text-xs text-muted-foreground">{notification?.email}</div>
                    </div>
                  </div>
                </td>
                <td className="p-3">
                  <span className="text-sm text-foreground">{notification?.messageType}</span>
                </td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(notification?.status)}`}>
                    {notification?.status}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center space-x-1">
                    <Icon 
                      name={notification?.channel === 'email' ? 'Mail' : notification?.channel === 'sms' ? 'MessageSquare' : 'Bell'} 
                      size={16} 
                      className="text-muted-foreground" 
                    />
                    <span className="text-sm text-foreground capitalize">{notification?.channel}</span>
                  </div>
                </td>
                <td className="p-3">
                  <span className="text-sm text-foreground">{formatTime(notification?.scheduledTime)}</span>
                </td>
                <td className="p-3">
                  <span className="text-sm text-foreground">{notification?.retryAttempts}/3</span>
                </td>
                <td className="p-3">
                  <div className="flex items-center space-x-1">
                    {notification?.status === 'pending' && (
                      <Button variant="ghost" size="icon" iconName="Send" />
                    )}
                    {notification?.status === 'failed' && (
                      <Button variant="ghost" size="icon" iconName="RotateCcw" />
                    )}
                    <Button variant="ghost" size="icon" iconName="Eye" />
                    <Button variant="ghost" size="icon" iconName="MoreHorizontal" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredNotifications?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Inbox" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No notifications found</h3>
          <p className="text-muted-foreground">Try adjusting your filters or create a new notification.</p>
        </div>
      )}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Showing {filteredNotifications?.length} of {notifications?.length} notifications</span>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled iconName="ChevronLeft">
              Previous
            </Button>
            <span className="px-3 py-1 bg-background border border-border rounded">1</span>
            <Button variant="outline" size="sm" disabled iconName="ChevronRight">
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationQueue;