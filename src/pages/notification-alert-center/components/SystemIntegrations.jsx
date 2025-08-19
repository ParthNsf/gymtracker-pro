import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const SystemIntegrations = () => {
  const [integrations, setIntegrations] = useState([
    {
      id: 1,
      name: "SendGrid Email",
      type: "email",
      status: "connected",
      provider: "SendGrid",
      lastSync: new Date(Date.now() - 300000),
      config: {
        apiKey: "SG.****-****-****",
        fromEmail: "noreply@gymtracker.com",
        fromName: "GymTracker Pro"
      },
      stats: {
        sent: 1247,
        delivered: 1189,
        bounced: 23,
        complaints: 2
      }
    },
    {
      id: 2,
      name: "Twilio SMS",
      type: "sms",
      status: "connected",
      provider: "Twilio",
      lastSync: new Date(Date.now() - 600000),
      config: {
        accountSid: "AC****-****-****",
        authToken: "****-****-****",
        fromNumber: "+1234567890"
      },
      stats: {
        sent: 456,
        delivered: 442,
        failed: 14,
        undelivered: 0
      }
    },
    {
      id: 3,
      name: "Firebase Push",
      type: "push",
      status: "connected",
      provider: "Firebase",
      lastSync: new Date(Date.now() - 180000),
      config: {
        serverKey: "AAAA****-****-****",
        senderId: "123456789",
        projectId: "gymtracker-pro"
      },
      stats: {
        sent: 234,
        delivered: 221,
        failed: 13,
        opened: 156
      }
    },
    {
      id: 4,
      name: "Mailgun Email",
      type: "email",
      status: "disconnected",
      provider: "Mailgun",
      lastSync: null,
      config: {
        apiKey: "",
        domain: "",
        fromEmail: ""
      },
      stats: {
        sent: 0,
        delivered: 0,
        bounced: 0,
        complaints: 0
      }
    },
    {
      id: 5,
      name: "OneSignal Push",
      type: "push",
      status: "error",
      provider: "OneSignal",
      lastSync: new Date(Date.now() - 3600000),
      config: {
        appId: "****-****-****",
        apiKey: "****-****-****"
      },
      stats: {
        sent: 0,
        delivered: 0,
        failed: 0,
        opened: 0
      },
      error: "Invalid API credentials"
    }
  ]);

  const [selectedIntegration, setSelectedIntegration] = useState(null);
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [configForm, setConfigForm] = useState({});
  const [testResults, setTestResults] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'bg-success text-success-foreground';
      case 'disconnected': return 'bg-muted text-muted-foreground';
      case 'error': return 'bg-error text-error-foreground';
      case 'testing': return 'bg-warning text-warning-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'email': return 'Mail';
      case 'sms': return 'MessageSquare';
      case 'push': return 'Bell';
      default: return 'Plug';
    }
  };

  const handleConfigure = (integration) => {
    setSelectedIntegration(integration);
    setConfigForm(integration?.config);
    setIsConfiguring(true);
    setTestResults(null);
  };

  const handleSaveConfig = () => {
    setIntegrations(prev => prev?.map(int => 
      int?.id === selectedIntegration?.id 
        ? { ...int, config: configForm, status: 'connected', lastSync: new Date() }
        : int
    ));
    setIsConfiguring(false);
    setSelectedIntegration(null);
  };

  const handleTestConnection = async () => {
    setTestResults({ status: 'testing', message: 'Testing connection...' });
    
    // Simulate API test
    setTimeout(() => {
      const success = Math.random() > 0.3; // 70% success rate
      setTestResults({
        status: success ? 'success' : 'error',
        message: success 
          ? 'Connection test successful! Integration is working properly.' :'Connection test failed. Please check your configuration.'
      });
    }, 2000);
  };

  const handleToggleIntegration = (id, enabled) => {
    setIntegrations(prev => prev?.map(int => 
      int?.id === id 
        ? { ...int, status: enabled ? 'connected' : 'disconnected' }
        : int
    ));
  };

  const formatLastSync = (date) => {
    if (!date) return 'Never';
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return date?.toLocaleDateString();
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground">System Integrations</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Manage notification service providers and delivery channels
            </p>
          </div>
          <Button variant="default" iconName="Plus">
            Add Integration
          </Button>
        </div>

        {/* Integration Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-success rounded-lg">
                <Icon name="CheckCircle" size={20} color="white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Integrations</p>
                <p className="text-xl font-semibold text-foreground">
                  {integrations?.filter(i => i?.status === 'connected')?.length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-warning rounded-lg">
                <Icon name="AlertTriangle" size={20} color="white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Issues</p>
                <p className="text-xl font-semibold text-foreground">
                  {integrations?.filter(i => i?.status === 'error')?.length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary rounded-lg">
                <Icon name="Send" size={20} color="white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Sent Today</p>
                <p className="text-xl font-semibold text-foreground">
                  {integrations?.reduce((sum, i) => sum + i?.stats?.sent, 0)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="p-6">
        {/* Integration List */}
        <div className="space-y-4">
          {integrations?.map((integration) => (
            <div key={integration?.id} className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-muted rounded-lg">
                    <Icon name={getTypeIcon(integration?.type)} size={24} className="text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{integration?.name}</h3>
                    <p className="text-sm text-muted-foreground">{integration?.provider}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(integration?.status)}`}>
                    {integration?.status}
                  </span>
                  {integration?.error && (
                    <div className="flex items-center space-x-1 text-error">
                      <Icon name="AlertCircle" size={16} />
                      <span className="text-xs">{integration?.error}</span>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={integration?.status === 'connected'}
                    onChange={(e) => handleToggleIntegration(integration?.id, e?.target?.checked)}
                    label="Enabled"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleConfigure(integration)}
                    iconName="Settings"
                  >
                    Configure
                  </Button>
                </div>
              </div>

              {/* Integration Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground">Sent</p>
                  <p className="text-lg font-semibold text-foreground">{integration?.stats?.sent}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Delivered</p>
                  <p className="text-lg font-semibold text-success">{integration?.stats?.delivered}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Failed</p>
                  <p className="text-lg font-semibold text-error">
                    {integration?.stats?.failed || integration?.stats?.bounced || 0}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Last Sync</p>
                  <p className="text-sm text-foreground">{formatLastSync(integration?.lastSync)}</p>
                </div>
              </div>

              {/* Delivery Rate Bar */}
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-success h-2 rounded-full transition-smooth"
                  style={{ 
                    width: `${integration?.stats?.sent > 0 ? (integration?.stats?.delivered / integration?.stats?.sent) * 100 : 0}%` 
                  }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Delivery Rate</span>
                <span>
                  {integration?.stats?.sent > 0 
                    ? `${((integration?.stats?.delivered / integration?.stats?.sent) * 100)?.toFixed(1)}%`
                    : '0%'
                  }
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Configuration Modal */}
      {isConfiguring && selectedIntegration && (
        <div className="fixed inset-0 z-1000 bg-black/50 backdrop-blur-sm">
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-md bg-popover border border-border rounded-lg shadow-modal">
              <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">
                    Configure {selectedIntegration?.name}
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsConfiguring(false)}
                    iconName="X"
                  />
                </div>
              </div>

              <div className="p-6 space-y-4">
                {selectedIntegration?.type === 'email' && (
                  <>
                    <Input
                      label="API Key"
                      type="password"
                      value={configForm?.apiKey || ''}
                      onChange={(e) => setConfigForm(prev => ({ ...prev, apiKey: e?.target?.value }))}
                      placeholder="Enter API key"
                    />
                    <Input
                      label="From Email"
                      type="email"
                      value={configForm?.fromEmail || ''}
                      onChange={(e) => setConfigForm(prev => ({ ...prev, fromEmail: e?.target?.value }))}
                      placeholder="noreply@yoursite.com"
                    />
                    <Input
                      label="From Name"
                      value={configForm?.fromName || ''}
                      onChange={(e) => setConfigForm(prev => ({ ...prev, fromName: e?.target?.value }))}
                      placeholder="Your Company Name"
                    />
                  </>
                )}

                {selectedIntegration?.type === 'sms' && (
                  <>
                    <Input
                      label="Account SID"
                      value={configForm?.accountSid || ''}
                      onChange={(e) => setConfigForm(prev => ({ ...prev, accountSid: e?.target?.value }))}
                      placeholder="Enter Account SID"
                    />
                    <Input
                      label="Auth Token"
                      type="password"
                      value={configForm?.authToken || ''}
                      onChange={(e) => setConfigForm(prev => ({ ...prev, authToken: e?.target?.value }))}
                      placeholder="Enter Auth Token"
                    />
                    <Input
                      label="From Number"
                      value={configForm?.fromNumber || ''}
                      onChange={(e) => setConfigForm(prev => ({ ...prev, fromNumber: e?.target?.value }))}
                      placeholder="+1234567890"
                    />
                  </>
                )}

                {selectedIntegration?.type === 'push' && (
                  <>
                    <Input
                      label="Server Key"
                      type="password"
                      value={configForm?.serverKey || ''}
                      onChange={(e) => setConfigForm(prev => ({ ...prev, serverKey: e?.target?.value }))}
                      placeholder="Enter Server Key"
                    />
                    <Input
                      label="Sender ID"
                      value={configForm?.senderId || ''}
                      onChange={(e) => setConfigForm(prev => ({ ...prev, senderId: e?.target?.value }))}
                      placeholder="Enter Sender ID"
                    />
                    {configForm?.projectId !== undefined && (
                      <Input
                        label="Project ID"
                        value={configForm?.projectId || ''}
                        onChange={(e) => setConfigForm(prev => ({ ...prev, projectId: e?.target?.value }))}
                        placeholder="Enter Project ID"
                      />
                    )}
                  </>
                )}

                {/* Test Connection */}
                <div className="pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={handleTestConnection}
                    iconName="Zap"
                    loading={testResults?.status === 'testing'}
                  >
                    Test Connection
                  </Button>
                  
                  {testResults && (
                    <div className={`mt-3 p-3 rounded-md ${
                      testResults?.status === 'success' ? 'bg-success/10 text-success' :
                      testResults?.status === 'error'? 'bg-error/10 text-error' : 'bg-warning/10 text-warning'
                    }`}>
                      <div className="flex items-center space-x-2">
                        <Icon 
                          name={
                            testResults?.status === 'success' ? 'CheckCircle' :
                            testResults?.status === 'error' ? 'XCircle' : 'Loader'
                          } 
                          size={16} 
                          className={testResults?.status === 'testing' ? 'animate-spin' : ''}
                        />
                        <span className="text-sm">{testResults?.message}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 border-t border-border">
                <div className="flex items-center justify-end space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => setIsConfiguring(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="default"
                    onClick={handleSaveConfig}
                    disabled={testResults?.status !== 'success'}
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

export default SystemIntegrations;