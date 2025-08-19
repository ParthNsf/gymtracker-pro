import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PaymentRecordsTab = ({ client, onAddPayment }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [dateRange, setDateRange] = useState('all');

  const paymentRecords = [
    {
      id: 1,
      date: '2024-08-15',
      amount: 100.00,
      method: 'Credit Card',
      status: 'completed',
      description: 'Monthly Premium Membership',
      transactionId: 'TXN-2024-001',
      cardLast4: '4532',
      receiptUrl: '#'
    },
    {
      id: 2,
      date: '2024-07-15',
      amount: 100.00,
      method: 'Credit Card',
      status: 'completed',
      description: 'Monthly Premium Membership',
      transactionId: 'TXN-2024-002',
      cardLast4: '4532',
      receiptUrl: '#'
    },
    {
      id: 3,
      date: '2024-06-15',
      amount: 100.00,
      method: 'Bank Transfer',
      status: 'completed',
      description: 'Monthly Premium Membership',
      transactionId: 'TXN-2024-003',
      accountLast4: '8901',
      receiptUrl: '#'
    },
    {
      id: 4,
      date: '2024-05-15',
      amount: 100.00,
      method: 'Credit Card',
      status: 'failed',
      description: 'Monthly Premium Membership',
      transactionId: 'TXN-2024-004',
      cardLast4: '4532',
      failureReason: 'Insufficient funds'
    },
    {
      id: 5,
      date: '2024-04-15',
      amount: 100.00,
      method: 'Cash',
      status: 'completed',
      description: 'Monthly Premium Membership',
      transactionId: 'TXN-2024-005',
      receivedBy: 'John Smith'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success text-success-foreground';
      case 'pending':
        return 'bg-warning text-warning-foreground';
      case 'failed':
        return 'bg-error text-error-foreground';
      case 'refunded':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'pending':
        return 'Clock';
      case 'failed':
        return 'XCircle';
      case 'refunded':
        return 'RotateCcw';
      default:
        return 'Circle';
    }
  };

  const getMethodIcon = (method) => {
    switch (method?.toLowerCase()) {
      case 'credit card':
        return 'CreditCard';
      case 'bank transfer':
        return 'Building2';
      case 'cash':
        return 'Banknote';
      case 'paypal':
        return 'Wallet';
      default:
        return 'DollarSign';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const filteredPayments = paymentRecords?.filter(payment => {
    const matchesSearch = payment?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         payment?.transactionId?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || payment?.status === filterStatus;
    
    let matchesDate = true;
    if (dateRange !== 'all') {
      const paymentDate = new Date(payment.date);
      const now = new Date();
      
      switch (dateRange) {
        case '30days':
          matchesDate = (now - paymentDate) <= (30 * 24 * 60 * 60 * 1000);
          break;
        case '90days':
          matchesDate = (now - paymentDate) <= (90 * 24 * 60 * 60 * 1000);
          break;
        case '1year':
          matchesDate = (now - paymentDate) <= (365 * 24 * 60 * 60 * 1000);
          break;
      }
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const totalPaid = paymentRecords?.filter(p => p?.status === 'completed')?.reduce((sum, p) => sum + p?.amount, 0);

  const failedPayments = paymentRecords?.filter(p => p?.status === 'failed')?.length;
  const lastPayment = paymentRecords?.find(p => p?.status === 'completed');

  if (!client) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Icon name="DollarSign" size={48} className="mx-auto mb-3 text-muted-foreground" />
          <p className="text-muted-foreground">Select a client to view payment records</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Payment Records</h2>
          <p className="text-muted-foreground">Complete payment history for {client?.name}</p>
        </div>
        <Button
          variant="default"
          iconName="Plus"
          iconPosition="left"
          onClick={onAddPayment}
        >
          Record Payment
        </Button>
      </div>
      {/* Payment Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="DollarSign" size={20} className="text-success" />
            <h4 className="font-medium text-foreground">Total Paid</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">{formatCurrency(totalPaid)}</p>
          <p className="text-xs text-muted-foreground">All time payments</p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Calendar" size={20} className="text-primary" />
            <h4 className="font-medium text-foreground">Last Payment</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {lastPayment ? formatCurrency(lastPayment?.amount) : 'N/A'}
          </p>
          <p className="text-xs text-muted-foreground">
            {lastPayment ? new Date(lastPayment.date)?.toLocaleDateString() : 'No payments'}
          </p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="XCircle" size={20} className="text-error" />
            <h4 className="font-medium text-foreground">Failed Payments</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">{failedPayments}</p>
          <p className="text-xs text-muted-foreground">Requires attention</p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={20} className="text-accent" />
            <h4 className="font-medium text-foreground">Avg Monthly</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">{formatCurrency(100)}</p>
          <p className="text-xs text-muted-foreground">Average payment</p>
        </div>
      </div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search payments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
          />
        </div>
        
        <div className="flex gap-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e?.target?.value)}
            className="px-3 py-2 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>
          
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e?.target?.value)}
            className="px-3 py-2 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Time</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="1year">Last Year</option>
          </select>
        </div>
      </div>
      {/* Payment Records Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Method
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Description
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredPayments?.map((payment) => (
                <tr key={payment?.id} className="hover:bg-muted/50">
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-foreground">
                      {new Date(payment.date)?.toLocaleDateString()}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(payment.date)?.toLocaleTimeString()}
                    </div>
                  </td>
                  
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-foreground">
                      {formatCurrency(payment?.amount)}
                    </div>
                  </td>
                  
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <Icon name={getMethodIcon(payment?.method)} size={16} className="text-muted-foreground" />
                      <div>
                        <div className="text-sm font-medium text-foreground">{payment?.method}</div>
                        {payment?.cardLast4 && (
                          <div className="text-xs text-muted-foreground">****{payment?.cardLast4}</div>
                        )}
                        {payment?.accountLast4 && (
                          <div className="text-xs text-muted-foreground">****{payment?.accountLast4}</div>
                        )}
                        {payment?.receivedBy && (
                          <div className="text-xs text-muted-foreground">By: {payment?.receivedBy}</div>
                        )}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <Icon name={getStatusIcon(payment?.status)} size={16} />
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(payment?.status)}`}>
                        {payment?.status?.charAt(0)?.toUpperCase() + payment?.status?.slice(1)}
                      </span>
                    </div>
                    {payment?.failureReason && (
                      <div className="text-xs text-error mt-1">{payment?.failureReason}</div>
                    )}
                  </td>
                  
                  <td className="px-4 py-4">
                    <div className="text-sm text-foreground">{payment?.description}</div>
                    <div className="text-xs text-muted-foreground">{payment?.transactionId}</div>
                  </td>
                  
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {payment?.receiptUrl && (
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Download"
                          title="Download Receipt"
                        />
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Eye"
                        title="View Details"
                      />
                      {payment?.status === 'failed' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="RotateCcw"
                          title="Retry Payment"
                        />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredPayments?.length === 0 && (
          <div className="p-8 text-center">
            <Icon name="Search" size={48} className="mx-auto mb-3 text-muted-foreground" />
            <p className="text-muted-foreground">No payment records found matching your criteria.</p>
          </div>
        )}
      </div>
      {/* Payment Methods Summary */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="font-semibold text-foreground mb-4">Payment Methods Used</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Credit Card', 'Bank Transfer', 'Cash']?.map((method) => {
            const methodPayments = paymentRecords?.filter(p => p?.method === method && p?.status === 'completed');
            const methodTotal = methodPayments?.reduce((sum, p) => sum + p?.amount, 0);
            
            return (
              <div key={method} className="flex items-center justify-between p-3 bg-muted rounded-md">
                <div className="flex items-center space-x-2">
                  <Icon name={getMethodIcon(method)} size={16} className="text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">{method}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">{formatCurrency(methodTotal)}</div>
                  <div className="text-xs text-muted-foreground">{methodPayments?.length} payments</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PaymentRecordsTab;