import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ClientDetailsPanel = ({ client, onClose, onUpdate }) => {
  const [activeTab, setActiveTab] = useState('details');
  const [isEditing, setIsEditing] = useState(false);
  const [editedClient, setEditedClient] = useState(client || {});
  const [newNote, setNewNote] = useState('');

  if (!client) {
    return (
      <div className="w-96 bg-card border-l border-border h-full flex items-center justify-center">
        <div className="text-center">
          <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Client Selected</h3>
          <p className="text-muted-foreground">Select a client to view details</p>
        </div>
      </div>
    );
  }

  const subscriptionHistory = [
    {
      id: 1,
      type: 'Monthly Premium',
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      status: 'completed',
      amount: 89.99
    },
    {
      id: 2,
      type: 'Monthly Premium',
      startDate: '2024-02-15',
      endDate: '2024-03-15',
      status: 'completed',
      amount: 89.99
    },
    {
      id: 3,
      type: 'Monthly Premium',
      startDate: '2024-03-15',
      endDate: '2024-04-15',
      status: 'active',
      amount: 89.99
    }
  ];

  const paymentHistory = [
    {
      id: 1,
      date: '2024-03-15',
      amount: 89.99,
      method: 'Credit Card',
      status: 'completed',
      reference: 'TXN-2024-001'
    },
    {
      id: 2,
      date: '2024-02-15',
      amount: 89.99,
      method: 'Credit Card',
      status: 'completed',
      reference: 'TXN-2024-002'
    },
    {
      id: 3,
      date: '2024-01-15',
      amount: 89.99,
      method: 'Bank Transfer',
      status: 'completed',
      reference: 'TXN-2024-003'
    }
  ];

  const notes = [
    {
      id: 1,
      author: 'John Manager',
      date: '2024-03-10',
      content: 'Client requested to upgrade to premium package next month. Follow up required.',
      type: 'note'
    },
    {
      id: 2,
      author: 'System',
      date: '2024-03-08',
      content: 'Payment processed successfully for March subscription.',
      type: 'system'
    },
    {
      id: 3,
      author: 'Sarah Staff',
      date: '2024-03-05',
      content: 'Client reported issue with locker access. Resolved by resetting access card.',
      type: 'note'
    }
  ];

  const tabs = [
    { id: 'details', label: 'Details', icon: 'User' },
    { id: 'history', label: 'History', icon: 'Clock' },
    { id: 'payments', label: 'Payments', icon: 'CreditCard' },
    { id: 'notes', label: 'Notes', icon: 'MessageSquare' }
  ];

  const handleSave = () => {
    onUpdate(editedClient);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedClient(client);
    setIsEditing(false);
  };

  const handleAddNote = () => {
    if (newNote?.trim()) {
      const note = {
        id: Date.now(),
        author: 'Current User',
        date: new Date()?.toISOString()?.split('T')?.[0],
        content: newNote,
        type: 'note'
      };
      // Here you would typically call an API to save the note
      console.log('Adding note:', note);
      setNewNote('');
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: 'bg-success text-success-foreground', label: 'Active' },
      completed: { color: 'bg-muted text-muted-foreground', label: 'Completed' },
      expired: { color: 'bg-error text-error-foreground', label: 'Expired' },
      pending: { color: 'bg-warning text-warning-foreground', label: 'Pending' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.pending;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {config?.label}
      </span>
    );
  };

  return (
    <div className="w-96 bg-card border-l border-border h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Client Details</h3>
          <div className="flex items-center space-x-2">
            {!isEditing ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditing(true)}
                iconName="Edit"
              />
            ) : (
              <>
                <Button size="sm" onClick={handleSave}>Save</Button>
                <Button variant="outline" size="sm" onClick={handleCancel}>Cancel</Button>
              </>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              iconName="X"
            />
          </div>
        </div>

        {/* Client Avatar and Basic Info */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="User" size={24} className="text-primary" />
          </div>
          <div>
            <h4 className="text-lg font-medium text-foreground">{client?.clientName}</h4>
            <p className="text-sm text-muted-foreground">{client?.email}</p>
            <div className="flex items-center space-x-2 mt-1">
              {getStatusBadge(client?.status)}
              <span className="text-xs text-muted-foreground">
                Member since {formatDate(client?.joinDate)}
              </span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-hover ${
                activeTab === tab?.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'details' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <Input
                label="Full Name"
                value={isEditing ? editedClient?.clientName : client?.clientName}
                onChange={(e) => setEditedClient({ ...editedClient, clientName: e?.target?.value })}
                disabled={!isEditing}
              />
              
              <Input
                label="Email"
                type="email"
                value={isEditing ? editedClient?.email : client?.email}
                onChange={(e) => setEditedClient({ ...editedClient, email: e?.target?.value })}
                disabled={!isEditing}
              />
              
              <Input
                label="Phone"
                value={isEditing ? editedClient?.phone : client?.phone}
                onChange={(e) => setEditedClient({ ...editedClient, phone: e?.target?.value })}
                disabled={!isEditing}
              />
              
              <Input
                label="Emergency Contact"
                value={isEditing ? editedClient?.emergencyContact : client?.emergencyContact}
                onChange={(e) => setEditedClient({ ...editedClient, emergencyContact: e?.target?.value })}
                disabled={!isEditing}
              />
            </div>

            <div className="pt-4 border-t border-border">
              <h5 className="text-sm font-medium text-foreground mb-3">Current Subscription</h5>
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{client?.subscriptionType}</span>
                  {getStatusBadge(client?.status)}
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <div>Start: {formatDate(client?.startDate)}</div>
                  <div>End: {formatDate(client?.endDate)}</div>
                  <div>Amount: {formatCurrency(client?.amount)}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-4">
            <h5 className="text-sm font-medium text-foreground">Subscription History</h5>
            <div className="space-y-3">
              {subscriptionHistory?.map((subscription) => (
                <div key={subscription?.id} className="bg-muted rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{subscription?.type}</span>
                    {getStatusBadge(subscription?.status)}
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div>{formatDate(subscription?.startDate)} - {formatDate(subscription?.endDate)}</div>
                    <div className="font-medium text-foreground">{formatCurrency(subscription?.amount)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="space-y-4">
            <h5 className="text-sm font-medium text-foreground">Payment History</h5>
            <div className="space-y-3">
              {paymentHistory?.map((payment) => (
                <div key={payment?.id} className="bg-muted rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{formatCurrency(payment?.amount)}</span>
                    {getStatusBadge(payment?.status)}
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div>{formatDate(payment?.date)}</div>
                    <div>{payment?.method}</div>
                    <div className="text-xs">Ref: {payment?.reference}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h5 className="text-sm font-medium text-foreground">Notes & Comments</h5>
            </div>
            
            {/* Add Note */}
            <div className="bg-muted rounded-lg p-4">
              <textarea
                placeholder="Add a note..."
                value={newNote}
                onChange={(e) => setNewNote(e?.target?.value)}
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm resize-none"
                rows={3}
              />
              <div className="flex justify-end mt-2">
                <Button size="sm" onClick={handleAddNote} disabled={!newNote?.trim()}>
                  Add Note
                </Button>
              </div>
            </div>

            {/* Notes List */}
            <div className="space-y-3">
              {notes?.map((note) => (
                <div key={note?.id} className="bg-muted rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name={note?.type === 'system' ? 'Settings' : 'User'} 
                        size={16} 
                        className="text-muted-foreground" 
                      />
                      <span className="text-sm font-medium text-foreground">{note?.author}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{formatDate(note?.date)}</span>
                  </div>
                  <p className="text-sm text-foreground">{note?.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientDetailsPanel;