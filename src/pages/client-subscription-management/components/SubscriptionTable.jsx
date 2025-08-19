import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const SubscriptionTable = ({ 
  subscriptions, 
  selectedItems, 
  onSelectionChange, 
  onSelectAll, 
  onRowClick, 
  onQuickAction,
  sortConfig,
  onSort 
}) => {
  const [editingCell, setEditingCell] = useState(null);
  const [editValue, setEditValue] = useState('');

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: 'bg-success text-success-foreground', label: 'Active' },
      expired: { color: 'bg-error text-error-foreground', label: 'Expired' },
      pending: { color: 'bg-warning text-warning-foreground', label: 'Pending' },
      suspended: { color: 'bg-muted text-muted-foreground', label: 'Suspended' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.pending;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {config?.label}
      </span>
    );
  };

  const getPaymentStatusBadge = (status) => {
    const statusConfig = {
      paid: { color: 'bg-success text-success-foreground', label: 'Paid', icon: 'CheckCircle' },
      overdue: { color: 'bg-error text-error-foreground', label: 'Overdue', icon: 'AlertCircle' },
      pending: { color: 'bg-warning text-warning-foreground', label: 'Pending', icon: 'Clock' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.pending;
    return (
      <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span>{config?.label}</span>
      </div>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const handleCellEdit = (subscriptionId, field, currentValue) => {
    setEditingCell(`${subscriptionId}-${field}`);
    setEditValue(currentValue);
  };

  const handleCellSave = (subscriptionId, field) => {
    // Here you would typically call an API to update the subscription
    console.log(`Updating subscription ${subscriptionId}, field ${field} to ${editValue}`);
    setEditingCell(null);
    setEditValue('');
  };

  const handleCellCancel = () => {
    setEditingCell(null);
    setEditValue('');
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) {
      return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    }
    return sortConfig?.direction === 'asc' 
      ? <Icon name="ArrowUp" size={14} className="text-foreground" />
      : <Icon name="ArrowDown" size={14} className="text-foreground" />;
  };

  const columns = [
    { key: 'clientName', label: 'Client Name', sortable: true },
    { key: 'subscriptionType', label: 'Type', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'startDate', label: 'Start Date', sortable: true },
    { key: 'endDate', label: 'End Date', sortable: true },
    { key: 'paymentStatus', label: 'Payment', sortable: true },
    { key: 'amount', label: 'Amount', sortable: true },
    { key: 'lastActivity', label: 'Last Activity', sortable: true },
    { key: 'actions', label: 'Actions', sortable: false }
  ];

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted border-b border-border">
            <tr>
              <th className="w-12 px-4 py-3">
                <Checkbox
                  checked={selectedItems?.length === subscriptions?.length && subscriptions?.length > 0}
                  onChange={(e) => onSelectAll(e?.target?.checked)}
                />
              </th>
              {columns?.map((column) => (
                <th 
                  key={column?.key}
                  className="px-4 py-3 text-left text-sm font-medium text-foreground"
                >
                  {column?.sortable ? (
                    <button
                      onClick={() => onSort(column?.key)}
                      className="flex items-center space-x-1 hover:text-primary transition-hover"
                    >
                      <span>{column?.label}</span>
                      {getSortIcon(column?.key)}
                    </button>
                  ) : (
                    column?.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {subscriptions?.map((subscription) => (
              <tr 
                key={subscription?.id}
                className="hover:bg-muted/50 transition-hover cursor-pointer"
                onClick={() => onRowClick(subscription)}
              >
                <td className="px-4 py-3" onClick={(e) => e?.stopPropagation()}>
                  <Checkbox
                    checked={selectedItems?.includes(subscription?.id)}
                    onChange={(e) => onSelectionChange(subscription?.id, e?.target?.checked)}
                  />
                </td>
                
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon name="User" size={16} className="text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{subscription?.clientName}</div>
                      <div className="text-sm text-muted-foreground">{subscription?.email}</div>
                    </div>
                  </div>
                </td>
                
                <td className="px-4 py-3">
                  {editingCell === `${subscription?.id}-subscriptionType` ? (
                    <div className="flex items-center space-x-2">
                      <select
                        value={editValue}
                        onChange={(e) => setEditValue(e?.target?.value)}
                        className="px-2 py-1 border border-border rounded text-sm"
                        autoFocus
                      >
                        <option value="monthly">Monthly</option>
                        <option value="quarterly">Quarterly</option>
                        <option value="annual">Annual</option>
                        <option value="custom">Custom</option>
                      </select>
                      <Button size="sm" onClick={() => handleCellSave(subscription?.id, 'subscriptionType')}>
                        <Icon name="Check" size={12} />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={handleCellCancel}>
                        <Icon name="X" size={12} />
                      </Button>
                    </div>
                  ) : (
                    <button
                      onClick={(e) => {
                        e?.stopPropagation();
                        handleCellEdit(subscription?.id, 'subscriptionType', subscription?.subscriptionType);
                      }}
                      className="text-sm text-foreground hover:text-primary capitalize"
                    >
                      {subscription?.subscriptionType}
                    </button>
                  )}
                </td>
                
                <td className="px-4 py-3">
                  {getStatusBadge(subscription?.status)}
                </td>
                
                <td className="px-4 py-3 text-sm text-foreground">
                  {formatDate(subscription?.startDate)}
                </td>
                
                <td className="px-4 py-3 text-sm text-foreground">
                  {formatDate(subscription?.endDate)}
                </td>
                
                <td className="px-4 py-3">
                  {getPaymentStatusBadge(subscription?.paymentStatus)}
                </td>
                
                <td className="px-4 py-3 text-sm font-medium text-foreground">
                  {formatCurrency(subscription?.amount)}
                </td>
                
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {subscription?.lastActivity}
                </td>
                
                <td className="px-4 py-3" onClick={(e) => e?.stopPropagation()}>
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onQuickAction('edit', subscription)}
                      iconName="Edit"
                      title="Edit subscription"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onQuickAction('renew', subscription)}
                      iconName="RefreshCw"
                      title="Renew subscription"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onQuickAction('more', subscription)}
                      iconName="MoreHorizontal"
                      title="More actions"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {subscriptions?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No subscriptions found</h3>
          <p className="text-muted-foreground">Try adjusting your filters or search criteria.</p>
        </div>
      )}
    </div>
  );
};

export default SubscriptionTable;