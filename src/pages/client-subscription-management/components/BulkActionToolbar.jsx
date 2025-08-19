import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkActionToolbar = ({ 
  selectedCount, 
  onBulkAction, 
  onClearSelection, 
  isProcessing = false 
}) => {
  const [selectedAction, setSelectedAction] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [actionDetails, setActionDetails] = useState({});

  const bulkActions = [
    { value: 'update-status', label: 'Update Status', icon: 'RefreshCw' },
    { value: 'renew-subscriptions', label: 'Renew Subscriptions', icon: 'Calendar' },
    { value: 'send-notifications', label: 'Send Notifications', icon: 'Mail' },
    { value: 'update-payment-status', label: 'Update Payment Status', icon: 'CreditCard' },
    { value: 'export-data', label: 'Export Selected', icon: 'Download' },
    { value: 'delete-subscriptions', label: 'Delete Subscriptions', icon: 'Trash2', destructive: true }
  ];

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'suspended', label: 'Suspended' },
    { value: 'expired', label: 'Expired' },
    { value: 'pending', label: 'Pending' }
  ];

  const paymentStatusOptions = [
    { value: 'paid', label: 'Paid' },
    { value: 'pending', label: 'Pending' },
    { value: 'overdue', label: 'Overdue' }
  ];

  const renewalOptions = [
    { value: '1-month', label: '1 Month' },
    { value: '3-months', label: '3 Months' },
    { value: '6-months', label: '6 Months' },
    { value: '12-months', label: '12 Months' }
  ];

  const notificationTemplates = [
    { value: 'renewal-reminder', label: 'Renewal Reminder' },
    { value: 'payment-overdue', label: 'Payment Overdue' },
    { value: 'welcome-message', label: 'Welcome Message' },
    { value: 'custom', label: 'Custom Message' }
  ];

  const handleActionSelect = (action) => {
    setSelectedAction(action);
    setShowConfirmation(true);
    setActionDetails({});
  };

  const handleConfirmAction = () => {
    onBulkAction(selectedAction, actionDetails);
    setShowConfirmation(false);
    setSelectedAction('');
    setActionDetails({});
  };

  const handleCancelAction = () => {
    setShowConfirmation(false);
    setSelectedAction('');
    setActionDetails({});
  };

  const getActionConfig = (actionValue) => {
    return bulkActions?.find(action => action?.value === actionValue);
  };

  const renderActionForm = () => {
    switch (selectedAction) {
      case 'update-status':
        return (
          <div className="space-y-4">
            <Select
              label="New Status"
              options={statusOptions}
              value={actionDetails?.status || ''}
              onChange={(value) => setActionDetails({ ...actionDetails, status: value })}
              placeholder="Select status"
            />
          </div>
        );

      case 'renew-subscriptions':
        return (
          <div className="space-y-4">
            <Select
              label="Renewal Period"
              options={renewalOptions}
              value={actionDetails?.period || ''}
              onChange={(value) => setActionDetails({ ...actionDetails, period: value })}
              placeholder="Select renewal period"
            />
            <div className="text-sm text-muted-foreground">
              This will extend the subscription end date by the selected period.
            </div>
          </div>
        );

      case 'send-notifications':
        return (
          <div className="space-y-4">
            <Select
              label="Notification Template"
              options={notificationTemplates}
              value={actionDetails?.template || ''}
              onChange={(value) => setActionDetails({ ...actionDetails, template: value })}
              placeholder="Select template"
            />
            {actionDetails?.template === 'custom' && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Custom Message
                </label>
                <textarea
                  value={actionDetails?.message || ''}
                  onChange={(e) => setActionDetails({ ...actionDetails, message: e?.target?.value })}
                  placeholder="Enter your custom message..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm resize-none"
                  rows={4}
                />
              </div>
            )}
          </div>
        );

      case 'update-payment-status':
        return (
          <div className="space-y-4">
            <Select
              label="Payment Status"
              options={paymentStatusOptions}
              value={actionDetails?.paymentStatus || ''}
              onChange={(value) => setActionDetails({ ...actionDetails, paymentStatus: value })}
              placeholder="Select payment status"
            />
          </div>
        );

      case 'export-data':
        return (
          <div className="space-y-4">
            <div className="text-sm text-foreground">
              Export {selectedCount} selected subscriptions to CSV format.
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="include-history"
                checked={actionDetails?.includeHistory || false}
                onChange={(e) => setActionDetails({ ...actionDetails, includeHistory: e?.target?.checked })}
                className="rounded border-border"
              />
              <label htmlFor="include-history" className="text-sm text-foreground">
                Include subscription history
              </label>
            </div>
          </div>
        );

      case 'delete-subscriptions':
        return (
          <div className="space-y-4">
            <div className="p-4 bg-error/10 border border-error/20 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="AlertTriangle" size={16} className="text-error" />
                <span className="text-sm font-medium text-error">Warning</span>
              </div>
              <p className="text-sm text-error">
                This action will permanently delete {selectedCount} subscriptions. This cannot be undone.
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="confirm-delete"
                checked={actionDetails?.confirmDelete || false}
                onChange={(e) => setActionDetails({ ...actionDetails, confirmDelete: e?.target?.checked })}
                className="rounded border-border"
              />
              <label htmlFor="confirm-delete" className="text-sm text-foreground">
                I understand this action cannot be undone
              </label>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (selectedCount === 0) {
    return null;
  }

  return (
    <>
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Icon name="CheckSquare" size={20} className="text-primary" />
              <span className="text-sm font-medium text-foreground">
                {selectedCount} subscription{selectedCount !== 1 ? 's' : ''} selected
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              {bulkActions?.map((action) => (
                <Button
                  key={action?.value}
                  variant={action?.destructive ? "destructive" : "outline"}
                  size="sm"
                  onClick={() => handleActionSelect(action?.value)}
                  iconName={action?.icon}
                  disabled={isProcessing}
                >
                  {action?.label}
                </Button>
              ))}
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            iconName="X"
          >
            Clear Selection
          </Button>
        </div>
      </div>
      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 z-1000 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-lg shadow-modal w-full max-w-md">
            <div className="p-6 border-b border-border">
              <div className="flex items-center space-x-3">
                <Icon 
                  name={getActionConfig(selectedAction)?.icon} 
                  size={20} 
                  className={getActionConfig(selectedAction)?.destructive ? "text-error" : "text-primary"} 
                />
                <h3 className="text-lg font-semibold text-foreground">
                  {getActionConfig(selectedAction)?.label}
                </h3>
              </div>
            </div>
            
            <div className="p-6">
              <div className="mb-4">
                <p className="text-sm text-muted-foreground">
                  This action will be applied to {selectedCount} selected subscription{selectedCount !== 1 ? 's' : ''}.
                </p>
              </div>
              
              {renderActionForm()}
            </div>
            
            <div className="p-6 border-t border-border flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={handleCancelAction}
                disabled={isProcessing}
              >
                Cancel
              </Button>
              <Button
                variant={getActionConfig(selectedAction)?.destructive ? "destructive" : "default"}
                onClick={handleConfirmAction}
                loading={isProcessing}
                disabled={
                  isProcessing || 
                  (selectedAction === 'delete-subscriptions' && !actionDetails?.confirmDelete) ||
                  (selectedAction === 'update-status' && !actionDetails?.status) ||
                  (selectedAction === 'renew-subscriptions' && !actionDetails?.period) ||
                  (selectedAction === 'send-notifications' && !actionDetails?.template) ||
                  (selectedAction === 'update-payment-status' && !actionDetails?.paymentStatus)
                }
              >
                {getActionConfig(selectedAction)?.destructive ? 'Delete' : 'Apply'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BulkActionToolbar;