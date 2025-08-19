import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const SystemMaintenancePanel = ({ onSave }) => {
  const [backupSettings, setBackupSettings] = useState({
    autoBackup: true,
    frequency: "daily",
    time: "02:00",
    retention: 30,
    location: "cloud",
    encryption: true,
    lastBackup: new Date(Date.now() - 86400000),
    nextBackup: new Date(Date.now() + 86400000 - (2 * 3600000))
  });

  const [integrationStatus, setIntegrationStatus] = useState([
    {
      id: 1,
      name: "Stripe Payment Gateway",
      type: "payment",
      status: "connected",
      lastSync: new Date(Date.now() - 300000),
      health: "healthy",
      responseTime: 145,
      uptime: 99.9
    },
    {
      id: 2,
      name: "Email Service (SendGrid)",
      type: "email",
      status: "connected",
      lastSync: new Date(Date.now() - 600000),
      health: "healthy",
      responseTime: 89,
      uptime: 99.8
    },
    {
      id: 3,
      name: "SMS Service (Twilio)",
      type: "sms",
      status: "warning",
      lastSync: new Date(Date.now() - 1800000),
      health: "degraded",
      responseTime: 2340,
      uptime: 98.5
    },
    {
      id: 4,
      name: "Cloud Storage (AWS S3)",
      type: "storage",
      status: "connected",
      lastSync: new Date(Date.now() - 900000),
      health: "healthy",
      responseTime: 67,
      uptime: 99.99
    }
  ]);

  const [systemMetrics, setSystemMetrics] = useState({
    databaseSize: "2.4 GB",
    totalMembers: 1247,
    activeSubscriptions: 892,
    systemUptime: "99.7%",
    avgResponseTime: "234ms",
    errorRate: "0.02%",
    lastOptimization: new Date(Date.now() - 604800000)
  });

  const [maintenanceMode, setMaintenanceMode] = useState({
    enabled: false,
    scheduledStart: "",
    scheduledEnd: "",
    message: "System maintenance in progress. We\'ll be back shortly!"
  });

  const [isLoading, setIsLoading] = useState(false);
  const [runningTask, setRunningTask] = useState(null);

  const frequencyOptions = [
    { value: "hourly", label: "Every Hour" },
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" }
  ];

  const locationOptions = [
    { value: "local", label: "Local Storage" },
    { value: "cloud", label: "Cloud Storage" },
    { value: "both", label: "Local + Cloud" }
  ];

  const handleBackupNow = async () => {
    setRunningTask('backup');
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      setBackupSettings(prev => ({
        ...prev,
        lastBackup: new Date(),
        nextBackup: new Date(Date.now() + 86400000)
      }));
    } finally {
      setRunningTask(null);
    }
  };

  const handleOptimizeDatabase = async () => {
    setRunningTask('optimize');
    try {
      await new Promise(resolve => setTimeout(resolve, 5000));
      setSystemMetrics(prev => ({
        ...prev,
        lastOptimization: new Date(),
        avgResponseTime: "198ms"
      }));
    } finally {
      setRunningTask(null);
    }
  };

  const handleTestIntegration = async (integrationId) => {
    setRunningTask(`test-${integrationId}`);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIntegrationStatus(prev =>
        prev?.map(integration =>
          integration?.id === integrationId
            ? { ...integration, lastSync: new Date(), status: "connected", health: "healthy" }
            : integration
        )
      );
    } finally {
      setRunningTask(null);
    }
  };

  const handleToggleMaintenanceMode = () => {
    setMaintenanceMode(prev => ({ ...prev, enabled: !prev?.enabled }));
  };

  const handleSaveAll = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      onSave({ backupSettings, integrationStatus, systemMetrics, maintenanceMode });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      default: return 'Circle';
    }
  };

  const getHealthColor = (health) => {
    switch (health) {
      case 'healthy': return 'bg-success';
      case 'degraded': return 'bg-warning';
      case 'critical': return 'bg-error';
      default: return 'bg-muted-foreground';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">System Maintenance</h3>
          <p className="text-sm text-muted-foreground">Manage backups, integrations, and system health</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant={maintenanceMode?.enabled ? "destructive" : "outline"}
            onClick={handleToggleMaintenanceMode}
            iconName={maintenanceMode?.enabled ? "AlertTriangle" : "Settings"}
          >
            {maintenanceMode?.enabled ? "Exit Maintenance" : "Maintenance Mode"}
          </Button>
          <Button
            onClick={handleSaveAll}
            loading={isLoading}
            iconName="Save"
          >
            Save Settings
          </Button>
        </div>
      </div>
      {/* Maintenance Mode Alert */}
      {maintenanceMode?.enabled && (
        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="AlertTriangle" size={20} className="text-warning" />
            <h4 className="font-medium text-warning">Maintenance Mode Active</h4>
          </div>
          <p className="text-sm text-foreground mb-3">{maintenanceMode?.message}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Scheduled Start"
              type="datetime-local"
              value={maintenanceMode?.scheduledStart}
              onChange={(e) => setMaintenanceMode(prev => ({ ...prev, scheduledStart: e?.target?.value }))}
            />
            <Input
              label="Scheduled End"
              type="datetime-local"
              value={maintenanceMode?.scheduledEnd}
              onChange={(e) => setMaintenanceMode(prev => ({ ...prev, scheduledEnd: e?.target?.value }))}
            />
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Backup Configuration */}
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-md font-medium text-foreground mb-4">Backup Configuration</h4>
            <div className="space-y-4">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={backupSettings?.autoBackup}
                  onChange={(e) => setBackupSettings(prev => ({ ...prev, autoBackup: e?.target?.checked }))}
                  className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                />
                <span className="text-sm text-foreground">Enable Auto Backup</span>
              </label>

              {backupSettings?.autoBackup && (
                <>
                  <Select
                    label="Frequency"
                    options={frequencyOptions}
                    value={backupSettings?.frequency}
                    onChange={(value) => setBackupSettings(prev => ({ ...prev, frequency: value }))}
                  />

                  <Input
                    label="Backup Time"
                    type="time"
                    value={backupSettings?.time}
                    onChange={(e) => setBackupSettings(prev => ({ ...prev, time: e?.target?.value }))}
                  />

                  <Input
                    label="Retention (days)"
                    type="number"
                    value={backupSettings?.retention}
                    onChange={(e) => setBackupSettings(prev => ({ ...prev, retention: parseInt(e?.target?.value) }))}
                    min="1"
                    max="365"
                  />

                  <Select
                    label="Storage Location"
                    options={locationOptions}
                    value={backupSettings?.location}
                    onChange={(value) => setBackupSettings(prev => ({ ...prev, location: value }))}
                  />

                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={backupSettings?.encryption}
                      onChange={(e) => setBackupSettings(prev => ({ ...prev, encryption: e?.target?.checked }))}
                      className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                    />
                    <span className="text-sm text-foreground">Encrypt Backups</span>
                  </label>
                </>
              )}

              <div className="pt-4 border-t border-border space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Last Backup:</span>
                  <span className="text-foreground">{backupSettings?.lastBackup?.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Next Backup:</span>
                  <span className="text-foreground">{backupSettings?.nextBackup?.toLocaleString()}</span>
                </div>
              </div>

              <Button
                onClick={handleBackupNow}
                loading={runningTask === 'backup'}
                iconName="Download"
                fullWidth
              >
                Backup Now
              </Button>
            </div>
          </div>

          {/* System Metrics */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-md font-medium text-foreground mb-4">System Metrics</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Database Size:</span>
                <span className="text-sm font-medium text-foreground">{systemMetrics?.databaseSize}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total Members:</span>
                <span className="text-sm font-medium text-foreground">{systemMetrics?.totalMembers?.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Active Subscriptions:</span>
                <span className="text-sm font-medium text-foreground">{systemMetrics?.activeSubscriptions?.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">System Uptime:</span>
                <span className="text-sm font-medium text-success">{systemMetrics?.systemUptime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Avg Response Time:</span>
                <span className="text-sm font-medium text-foreground">{systemMetrics?.avgResponseTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Error Rate:</span>
                <span className="text-sm font-medium text-success">{systemMetrics?.errorRate}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between text-sm mb-3">
                <span className="text-muted-foreground">Last Optimization:</span>
                <span className="text-foreground">{systemMetrics?.lastOptimization?.toLocaleDateString()}</span>
              </div>
              <Button
                onClick={handleOptimizeDatabase}
                loading={runningTask === 'optimize'}
                iconName="Zap"
                variant="outline"
                fullWidth
              >
                Optimize Database
              </Button>
            </div>
          </div>
        </div>

        {/* Integration Status */}
        <div className="xl:col-span-2">
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-md font-medium text-foreground mb-4">Integration Health Monitor</h4>
            <div className="space-y-4">
              {integrationStatus?.map((integration) => (
                <div
                  key={integration?.id}
                  className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-hover"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${getHealthColor(integration?.health)}`} />
                      <div>
                        <h5 className="font-medium text-foreground">{integration?.name}</h5>
                        <div className="flex items-center space-x-2 mt-1">
                          <Icon 
                            name={getStatusIcon(integration?.status)} 
                            size={14} 
                            className={getStatusColor(integration?.status)} 
                          />
                          <span className={`text-sm ${getStatusColor(integration?.status)}`}>
                            {integration?.status === 'connected' ? 'Connected' :
                             integration?.status === 'warning' ? 'Warning' : 'Disconnected'}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleTestIntegration(integration?.id)}
                      loading={runningTask === `test-${integration?.id}`}
                      iconName="RefreshCw"
                    >
                      Test
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Last Sync:</span>
                      <div className="text-foreground">{integration?.lastSync?.toLocaleTimeString()}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Response Time:</span>
                      <div className={`${integration?.responseTime > 1000 ? 'text-warning' : 'text-foreground'}`}>
                        {integration?.responseTime}ms
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Uptime:</span>
                      <div className={`${integration?.uptime < 99 ? 'text-warning' : 'text-success'}`}>
                        {integration?.uptime}%
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Type:</span>
                      <div className="text-foreground capitalize">{integration?.type}</div>
                    </div>
                  </div>

                  {integration?.status === 'warning' && (
                    <div className="mt-3 p-2 bg-warning/10 border border-warning/20 rounded text-sm text-warning">
                      <Icon name="AlertTriangle" size={16} className="inline mr-2" />
                      High response time detected. Consider checking service status.
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <div className="flex items-center justify-between mb-4">
                <h5 className="font-medium text-foreground">System Alerts</h5>
                <Button variant="outline" size="sm" iconName="Settings">
                  Configure Alerts
                </Button>
              </div>
              
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                  />
                  <span className="text-sm text-foreground">Email alerts for integration failures</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                  />
                  <span className="text-sm text-foreground">SMS alerts for critical system issues</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                  />
                  <span className="text-sm text-foreground">Daily health reports</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemMaintenancePanel;