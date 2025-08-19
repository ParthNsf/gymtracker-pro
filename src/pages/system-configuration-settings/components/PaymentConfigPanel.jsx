import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PaymentConfigPanel = ({ onSave }) => {
  const [paymentProcessors, setPaymentProcessors] = useState([
    {
      id: 1,
      name: "Stripe",
      type: "stripe",
      isActive: true,
      isConnected: true,
      publicKey: "pk_test_51H...",
      secretKey: "sk_test_51H...",
      webhookUrl: "https://api.gymtracker.com/webhooks/stripe",
      processingFee: 2.9,
      fixedFee: 0.30,
      currency: "USD",
      supportedMethods: ["card", "ach", "apple_pay", "google_pay"],
      lastSync: new Date(Date.now() - 300000),
      status: "connected"
    },
    {
      id: 2,
      name: "PayPal",
      type: "paypal",
      isActive: false,
      isConnected: false,
      clientId: "",
      clientSecret: "",
      webhookUrl: "https://api.gymtracker.com/webhooks/paypal",
      processingFee: 3.49,
      fixedFee: 0.49,
      currency: "USD",
      supportedMethods: ["paypal", "card"],
      lastSync: null,
      status: "disconnected"
    },
    {
      id: 3,
      name: "Square",
      type: "square",
      isActive: false,
      isConnected: false,
      applicationId: "",
      accessToken: "",
      webhookUrl: "https://api.gymtracker.com/webhooks/square",
      processingFee: 2.6,
      fixedFee: 0.10,
      currency: "USD",
      supportedMethods: ["card", "cash_app"],
      lastSync: null,
      status: "disconnected"
    }
  ]);

  const [paymentSettings, setPaymentSettings] = useState({
    defaultProcessor: "stripe",
    autoRetry: true,
    retryAttempts: 3,
    retryInterval: 24,
    failedPaymentAction: "suspend",
    gracePeriod: 3,
    latePaymentFee: 10.00,
    requireCvv: true,
    savePaymentMethods: true,
    sendPaymentReceipts: true,
    allowPartialPayments: false,
    minimumPaymentAmount: 10.00
  });

  const [editingProcessor, setEditingProcessor] = useState(null);
  const [testingProcessor, setTestingProcessor] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const processorTypeOptions = [
    { value: "stripe", label: "Stripe" },
    { value: "paypal", label: "PayPal" },
    { value: "square", label: "Square" },
    { value: "authorize_net", label: "Authorize.Net" }
  ];

  const failedPaymentActionOptions = [
    { value: "suspend", label: "Suspend Membership" },
    { value: "grace", label: "Grace Period" },
    { value: "notify", label: "Notify Only" },
    { value: "cancel", label: "Cancel Subscription" }
  ];

  const handleProcessorEdit = (processor) => {
    setEditingProcessor({ ...processor });
  };

  const handleProcessorSave = () => {
    setPaymentProcessors(prev =>
      prev?.map(p => p?.id === editingProcessor?.id ? editingProcessor : p)
    );
    setEditingProcessor(null);
  };

  const handleTestConnection = async (processorId) => {
    setTestingProcessor(processorId);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setPaymentProcessors(prev =>
        prev?.map(p => p?.id === processorId ? { ...p, status: "connected", isConnected: true, lastSync: new Date() } : p)
      );
    } catch (error) {
      setPaymentProcessors(prev =>
        prev?.map(p => p?.id === processorId ? { ...p, status: "error", isConnected: false } : p)
      );
    } finally {
      setTestingProcessor(null);
    }
  };

  const handleToggleProcessor = (processorId) => {
    setPaymentProcessors(prev =>
      prev?.map(p => p?.id === processorId ? { ...p, isActive: !p?.isActive } : p)
    );
  };

  const handleSaveAll = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      onSave({ processors: paymentProcessors, settings: paymentSettings });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'text-success';
      case 'error': return 'text-error';
      case 'disconnected': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected': return 'CheckCircle';
      case 'error': return 'XCircle';
      case 'disconnected': return 'Circle';
      default: return 'Circle';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Payment Configuration</h3>
          <p className="text-sm text-muted-foreground">Manage payment processors and billing settings</p>
        </div>
        <Button
          onClick={handleSaveAll}
          loading={isLoading}
          iconName="Save"
        >
          Save All Changes
        </Button>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Payment Processors */}
        <div className="xl:col-span-2 space-y-6">
          <div>
            <h4 className="text-md font-medium text-foreground mb-4">Payment Processors</h4>
            <div className="space-y-4">
              {paymentProcessors?.map((processor) => (
                <div
                  key={processor?.id}
                  className={`bg-card border rounded-lg p-6 transition-hover ${
                    processor?.isActive ? 'border-border' : 'border-muted bg-muted/50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        processor?.type === 'stripe' ? 'bg-blue-100 text-blue-600' :
                        processor?.type === 'paypal'? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                      }`}>
                        <Icon 
                          name={processor?.type === 'stripe' ? 'CreditCard' : 
                                processor?.type === 'paypal' ? 'Wallet' : 'Building2'} 
                          size={20} 
                        />
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground">{processor?.name}</h5>
                        <div className="flex items-center space-x-2 mt-1">
                          <Icon 
                            name={getStatusIcon(processor?.status)} 
                            size={14} 
                            className={getStatusColor(processor?.status)} 
                          />
                          <span className={`text-sm ${getStatusColor(processor?.status)}`}>
                            {processor?.status === 'connected' ? 'Connected' :
                             processor?.status === 'error' ? 'Connection Error' : 'Not Connected'}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={processor?.isActive}
                          onChange={() => handleToggleProcessor(processor?.id)}
                          className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                        />
                        <span className="text-sm text-foreground">Active</span>
                      </label>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleProcessorEdit(processor)}
                        iconName="Settings"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Processing Fee:</span>
                      <span className="ml-2 text-foreground">{processor?.processingFee}% + ${processor?.fixedFee}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Currency:</span>
                      <span className="ml-2 text-foreground">{processor?.currency}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {processor?.supportedMethods?.map((method) => (
                      <span
                        key={method}
                        className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full"
                      >
                        {method?.replace('_', ' ')?.toUpperCase()}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                      {processor?.lastSync ? 
                        `Last sync: ${processor?.lastSync?.toLocaleString()}` : 
                        'Never synced'
                      }
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleTestConnection(processor?.id)}
                      loading={testingProcessor === processor?.id}
                      iconName="Zap"
                    >
                      Test Connection
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Transaction Test */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-md font-medium text-foreground mb-4">Test Transaction</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Test your payment configuration with a small transaction
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <Input
                label="Test Amount"
                type="number"
                placeholder="1.00"
                step="0.01"
                min="0.01"
              />
              <Select
                label="Processor"
                options={paymentProcessors?.filter(p => p?.isActive && p?.isConnected)?.map(p => ({ value: p?.type, label: p?.name }))}
                value={paymentSettings?.defaultProcessor}
                onChange={() => {}}
              />
              <div className="flex items-end">
                <Button
                  variant="outline"
                  fullWidth
                  iconName="Play"
                >
                  Run Test
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Settings */}
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-md font-medium text-foreground mb-4">Payment Settings</h4>
            <div className="space-y-4">
              <Select
                label="Default Processor"
                options={paymentProcessors?.filter(p => p?.isActive)?.map(p => ({ value: p?.type, label: p?.name }))}
                value={paymentSettings?.defaultProcessor}
                onChange={(value) => setPaymentSettings(prev => ({ ...prev, defaultProcessor: value }))}
              />

              <div className="space-y-3">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={paymentSettings?.autoRetry}
                    onChange={(e) => setPaymentSettings(prev => ({ ...prev, autoRetry: e?.target?.checked }))}
                    className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                  />
                  <span className="text-sm text-foreground">Auto Retry Failed Payments</span>
                </label>

                {paymentSettings?.autoRetry && (
                  <div className="ml-6 space-y-3">
                    <Input
                      label="Retry Attempts"
                      type="number"
                      value={paymentSettings?.retryAttempts}
                      onChange={(e) => setPaymentSettings(prev => ({ ...prev, retryAttempts: parseInt(e?.target?.value) }))}
                      min="1"
                      max="10"
                    />
                    <Input
                      label="Retry Interval (hours)"
                      type="number"
                      value={paymentSettings?.retryInterval}
                      onChange={(e) => setPaymentSettings(prev => ({ ...prev, retryInterval: parseInt(e?.target?.value) }))}
                      min="1"
                      max="168"
                    />
                  </div>
                )}
              </div>

              <Select
                label="Failed Payment Action"
                options={failedPaymentActionOptions}
                value={paymentSettings?.failedPaymentAction}
                onChange={(value) => setPaymentSettings(prev => ({ ...prev, failedPaymentAction: value }))}
              />

              <Input
                label="Grace Period (days)"
                type="number"
                value={paymentSettings?.gracePeriod}
                onChange={(e) => setPaymentSettings(prev => ({ ...prev, gracePeriod: parseInt(e?.target?.value) }))}
                min="0"
                max="30"
              />

              <Input
                label="Late Payment Fee ($)"
                type="number"
                value={paymentSettings?.latePaymentFee}
                onChange={(e) => setPaymentSettings(prev => ({ ...prev, latePaymentFee: parseFloat(e?.target?.value) }))}
                min="0"
                step="0.01"
              />
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-md font-medium text-foreground mb-4">Security & Features</h4>
            <div className="space-y-3">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={paymentSettings?.requireCvv}
                  onChange={(e) => setPaymentSettings(prev => ({ ...prev, requireCvv: e?.target?.checked }))}
                  className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                />
                <span className="text-sm text-foreground">Require CVV</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={paymentSettings?.savePaymentMethods}
                  onChange={(e) => setPaymentSettings(prev => ({ ...prev, savePaymentMethods: e?.target?.checked }))}
                  className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                />
                <span className="text-sm text-foreground">Save Payment Methods</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={paymentSettings?.sendPaymentReceipts}
                  onChange={(e) => setPaymentSettings(prev => ({ ...prev, sendPaymentReceipts: e?.target?.checked }))}
                  className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                />
                <span className="text-sm text-foreground">Send Payment Receipts</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={paymentSettings?.allowPartialPayments}
                  onChange={(e) => setPaymentSettings(prev => ({ ...prev, allowPartialPayments: e?.target?.checked }))}
                  className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                />
                <span className="text-sm text-foreground">Allow Partial Payments</span>
              </label>

              {paymentSettings?.allowPartialPayments && (
                <div className="ml-6">
                  <Input
                    label="Minimum Payment ($)"
                    type="number"
                    value={paymentSettings?.minimumPaymentAmount}
                    onChange={(e) => setPaymentSettings(prev => ({ ...prev, minimumPaymentAmount: parseFloat(e?.target?.value) }))}
                    min="1"
                    step="0.01"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Edit Processor Modal */}
      {editingProcessor && (
        <div className="fixed inset-0 z-1000 bg-black/50 backdrop-blur-sm">
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-lg bg-popover border border-border rounded-lg shadow-modal">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-popover-foreground">
                    Configure {editingProcessor?.name}
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setEditingProcessor(null)}
                    iconName="X"
                  />
                </div>

                <div className="space-y-4">
                  {editingProcessor?.type === 'stripe' && (
                    <>
                      <Input
                        label="Publishable Key"
                        type="text"
                        value={editingProcessor?.publicKey}
                        onChange={(e) => setEditingProcessor(prev => ({ ...prev, publicKey: e?.target?.value }))}
                        placeholder="pk_test_..."
                      />
                      <Input
                        label="Secret Key"
                        type="password"
                        value={editingProcessor?.secretKey}
                        onChange={(e) => setEditingProcessor(prev => ({ ...prev, secretKey: e?.target?.value }))}
                        placeholder="sk_test_..."
                      />
                    </>
                  )}

                  {editingProcessor?.type === 'paypal' && (
                    <>
                      <Input
                        label="Client ID"
                        type="text"
                        value={editingProcessor?.clientId}
                        onChange={(e) => setEditingProcessor(prev => ({ ...prev, clientId: e?.target?.value }))}
                        placeholder="Client ID"
                      />
                      <Input
                        label="Client Secret"
                        type="password"
                        value={editingProcessor?.clientSecret}
                        onChange={(e) => setEditingProcessor(prev => ({ ...prev, clientSecret: e?.target?.value }))}
                        placeholder="Client Secret"
                      />
                    </>
                  )}

                  <Input
                    label="Webhook URL"
                    type="url"
                    value={editingProcessor?.webhookUrl}
                    onChange={(e) => setEditingProcessor(prev => ({ ...prev, webhookUrl: e?.target?.value }))}
                    placeholder="https://..."
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Processing Fee (%)"
                      type="number"
                      value={editingProcessor?.processingFee}
                      onChange={(e) => setEditingProcessor(prev => ({ ...prev, processingFee: parseFloat(e?.target?.value) }))}
                      min="0"
                      step="0.01"
                    />
                    <Input
                      label="Fixed Fee ($)"
                      type="number"
                      value={editingProcessor?.fixedFee}
                      onChange={(e) => setEditingProcessor(prev => ({ ...prev, fixedFee: parseFloat(e?.target?.value) }))}
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-3 mt-8 pt-6 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={() => setEditingProcessor(null)}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleProcessorSave}
                    iconName="Save"
                  >
                    Save Configuration
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentConfigPanel;