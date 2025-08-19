import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const DashboardCustomizer = ({ isOpen, onClose, onSaveLayout }) => {
  const [selectedLayout, setSelectedLayout] = useState('default');
  const [visibleWidgets, setVisibleWidgets] = useState({
    revenue_trend: true,
    subscription_growth: true,
    churn_analysis: true,
    payment_methods: true,
    acquisition_channels: true,
    cohort_analysis: false,
    kpi_metrics: true,
    alerts: true,
    predictions: true
  });
  const [userRole, setUserRole] = useState('manager');

  const layoutOptions = [
    { value: 'default', label: 'Default Layout' },
    { value: 'executive', label: 'Executive Dashboard' },
    { value: 'operational', label: 'Operational View' },
    { value: 'financial', label: 'Financial Focus' },
    { value: 'custom', label: 'Custom Layout' }
  ];

  const roleOptions = [
    { value: 'owner', label: 'Gym Owner' },
    { value: 'manager', label: 'Gym Manager' },
    { value: 'staff', label: 'Front Desk Staff' }
  ];

  const widgetCategories = [
    {
      category: 'Charts & Visualizations',
      widgets: [
        { key: 'revenue_trend', label: 'Revenue Trends', description: 'Monthly revenue tracking and forecasting' },
        { key: 'subscription_growth', label: 'Subscription Growth', description: 'Active subscription count over time' },
        { key: 'churn_analysis', label: 'Churn Analysis', description: 'Customer retention and churn rates' },
        { key: 'payment_methods', label: 'Payment Methods', description: 'Distribution of payment preferences' },
        { key: 'acquisition_channels', label: 'Acquisition Channels', description: 'Customer acquisition source analysis' },
        { key: 'cohort_analysis', label: 'Cohort Analysis', description: 'Customer lifetime value tracking' }
      ]
    },
    {
      category: 'Key Performance Indicators',
      widgets: [
        { key: 'kpi_metrics', label: 'KPI Metrics Panel', description: 'Essential business metrics at a glance' },
        { key: 'alerts', label: 'Smart Alerts', description: 'Automated notifications and warnings' },
        { key: 'predictions', label: 'Predictive Insights', description: 'AI-powered business forecasting' }
      ]
    }
  ];

  const savedLayouts = [
    { name: 'Morning Review', description: 'Quick overview for daily standup', lastUsed: '2 hours ago' },
    { name: 'Weekly Report', description: 'Comprehensive weekly analysis', lastUsed: '3 days ago' },
    { name: 'Executive Summary', description: 'High-level metrics for leadership', lastUsed: '1 week ago' }
  ];

  const handleWidgetToggle = (widgetKey) => {
    setVisibleWidgets(prev => ({
      ...prev,
      [widgetKey]: !prev?.[widgetKey]
    }));
  };

  const handleSaveLayout = () => {
    const layoutConfig = {
      layout: selectedLayout,
      widgets: visibleWidgets,
      role: userRole,
      timestamp: new Date()?.toISOString()
    };
    onSaveLayout(layoutConfig);
    onClose();
  };

  const handleLoadLayout = (layoutName) => {
    // Mock loading saved layout
    console.log('Loading layout:', layoutName);
  };

  const getWidgetCount = () => {
    return Object.values(visibleWidgets)?.filter(Boolean)?.length;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-1000 bg-black/50 backdrop-blur-sm">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-4xl bg-card border border-border rounded-lg shadow-modal max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Dashboard Customization</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Customize your analytics dashboard layout and widgets
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                iconName="X"
              />
            </div>
          </div>

          <div className="flex h-[600px]">
            {/* Left Panel - Configuration */}
            <div className="w-1/2 p-6 border-r border-border overflow-y-auto">
              <div className="space-y-6">
                {/* Layout Selection */}
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-foreground">Layout Template</h3>
                  <Select
                    options={layoutOptions}
                    value={selectedLayout}
                    onChange={setSelectedLayout}
                    label="Choose Layout"
                  />
                </div>

                {/* Role-based Configuration */}
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-foreground">User Role</h3>
                  <Select
                    options={roleOptions}
                    value={userRole}
                    onChange={setUserRole}
                    label="Select Role"
                    description="Different roles see different metrics and controls"
                  />
                </div>

                {/* Widget Selection */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-foreground">Visible Widgets</h3>
                    <span className="text-sm text-muted-foreground">
                      {getWidgetCount()} selected
                    </span>
                  </div>

                  {widgetCategories?.map((category) => (
                    <div key={category?.category} className="space-y-3">
                      <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                        {category?.category}
                      </h4>
                      <div className="space-y-2">
                        {category?.widgets?.map((widget) => (
                          <div key={widget?.key} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                            <Checkbox
                              checked={visibleWidgets?.[widget?.key] || false}
                              onChange={() => handleWidgetToggle(widget?.key)}
                            />
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium text-foreground">{widget?.label}</div>
                              <div className="text-xs text-muted-foreground mt-1">{widget?.description}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Panel - Preview & Saved Layouts */}
            <div className="w-1/2 p-6 overflow-y-auto">
              <div className="space-y-6">
                {/* Layout Preview */}
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-foreground">Layout Preview</h3>
                  <div className="bg-muted/30 border border-border rounded-lg p-4 h-48">
                    <div className="grid grid-cols-3 gap-2 h-full">
                      {/* Mock preview grid */}
                      <div className="col-span-2 bg-primary/10 border border-primary/20 rounded flex items-center justify-center">
                        <Icon name="BarChart3" size={24} className="text-primary" />
                      </div>
                      <div className="bg-secondary/10 border border-secondary/20 rounded flex items-center justify-center">
                        <Icon name="PieChart" size={20} className="text-secondary" />
                      </div>
                      <div className="bg-accent/10 border border-accent/20 rounded flex items-center justify-center">
                        <Icon name="TrendingUp" size={20} className="text-accent" />
                      </div>
                      <div className="col-span-2 bg-success/10 border border-success/20 rounded flex items-center justify-center">
                        <Icon name="Users" size={20} className="text-success" />
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Preview shows approximate widget placement. Actual layout may vary based on screen size.
                  </p>
                </div>

                {/* Saved Layouts */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-foreground">Saved Layouts</h3>
                    <Button variant="ghost" size="sm" iconName="Plus">
                      Save Current
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {savedLayouts?.map((layout, index) => (
                      <div key={index} className="p-3 bg-muted/50 border border-border rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-medium text-foreground">{layout?.name}</div>
                            <div className="text-xs text-muted-foreground mt-1">{layout?.description}</div>
                            <div className="text-xs text-muted-foreground mt-1">Last used: {layout?.lastUsed}</div>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Button
                              variant="ghost"
                              size="xs"
                              onClick={() => handleLoadLayout(layout?.name)}
                              iconName="Download"
                            />
                            <Button
                              variant="ghost"
                              size="xs"
                              iconName="Trash2"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-foreground">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" iconName="RotateCcw">
                      Reset to Default
                    </Button>
                    <Button variant="outline" size="sm" iconName="Copy">
                      Duplicate Layout
                    </Button>
                    <Button variant="outline" size="sm" iconName="Share">
                      Share Layout
                    </Button>
                    <Button variant="outline" size="sm" iconName="Download">
                      Export Config
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-border bg-muted/30">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Changes will be saved to your profile and synced across devices
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="ghost" onClick={onClose}>
                  Cancel
                </Button>
                <Button onClick={handleSaveLayout} iconName="Save" iconPosition="left">
                  Save Layout
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCustomizer;