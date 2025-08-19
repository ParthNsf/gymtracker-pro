import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportModal = ({ isOpen, onClose, onExport }) => {
  const [exportConfig, setExportConfig] = useState({
    format: 'pdf',
    dateRange: 'current',
    includeCharts: true,
    includeData: true,
    includeMetrics: true,
    includePredictions: false,
    reportTitle: 'Subscription Analytics Report',
    recipientEmail: '',
    scheduleFrequency: 'none'
  });

  const formatOptions = [
    { value: 'pdf', label: 'PDF Report', description: 'Professional formatted report' },
    { value: 'excel', label: 'Excel Spreadsheet', description: 'Raw data with charts' },
    { value: 'csv', label: 'CSV Data', description: 'Raw data only' },
    { value: 'powerpoint', label: 'PowerPoint', description: 'Presentation format' }
  ];

  const dateRangeOptions = [
    { value: 'current', label: 'Current View' },
    { value: 'last_7_days', label: 'Last 7 Days' },
    { value: 'last_30_days', label: 'Last 30 Days' },
    { value: 'last_90_days', label: 'Last 90 Days' },
    { value: 'last_year', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const scheduleOptions = [
    { value: 'none', label: 'One-time Export' },
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' }
  ];

  const reportTemplates = [
    {
      name: 'Executive Summary',
      description: 'High-level metrics and trends for leadership',
      includes: ['Key metrics', 'Revenue trends', 'Growth analysis']
    },
    {
      name: 'Operational Report',
      description: 'Detailed operational metrics for managers',
      includes: ['All charts', 'Customer data', 'Staff performance']
    },
    {
      name: 'Financial Analysis',
      description: 'Revenue and financial performance focus',
      includes: ['Revenue charts', 'Payment analysis', 'Forecasting']
    },
    {
      name: 'Customer Insights',
      description: 'Customer behavior and retention analysis',
      includes: ['Churn analysis', 'Cohort data', 'Acquisition channels']
    }
  ];

  const handleConfigChange = (key, value) => {
    setExportConfig(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleTemplateSelect = (template) => {
    // Apply template configuration
    const templateConfig = {
      ...exportConfig,
      reportTitle: template?.name,
      includeCharts: true,
      includeData: true,
      includeMetrics: true,
      includePredictions: template?.name === 'Financial Analysis'
    };
    setExportConfig(templateConfig);
  };

  const handleExport = () => {
    onExport(exportConfig);
    onClose();
  };

  const getEstimatedSize = () => {
    let size = 0.5; // Base size in MB
    if (exportConfig?.includeCharts) size += 2;
    if (exportConfig?.includeData) size += 1.5;
    if (exportConfig?.includeMetrics) size += 0.5;
    if (exportConfig?.includePredictions) size += 1;
    
    return size?.toFixed(1);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-1000 bg-black/50 backdrop-blur-sm">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-3xl bg-card border border-border rounded-lg shadow-modal max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Export Analytics Report</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Generate and export comprehensive analytics reports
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
            <div className="w-2/3 p-6 border-r border-border overflow-y-auto">
              <div className="space-y-6">
                {/* Report Templates */}
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-foreground">Quick Templates</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {reportTemplates?.map((template, index) => (
                      <div
                        key={index}
                        className="p-3 border border-border rounded-lg cursor-pointer hover:border-primary/50 transition-hover"
                        onClick={() => handleTemplateSelect(template)}
                      >
                        <div className="text-sm font-medium text-foreground">{template?.name}</div>
                        <div className="text-xs text-muted-foreground mt-1">{template?.description}</div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {template?.includes?.map((item, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-muted text-xs rounded">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Export Format */}
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-foreground">Export Format</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {formatOptions?.map((format) => (
                      <div
                        key={format?.value}
                        className={`p-3 border rounded-lg cursor-pointer transition-hover ${
                          exportConfig?.format === format?.value
                            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                        }`}
                        onClick={() => handleConfigChange('format', format?.value)}
                      >
                        <div className="flex items-center space-x-2">
                          <Icon 
                            name={
                              format?.value === 'pdf' ? 'FileText' :
                              format?.value === 'excel' ? 'Sheet' :
                              format?.value === 'csv' ? 'Database' : 'Presentation'
                            } 
                            size={16} 
                            className="text-primary"
                          />
                          <div>
                            <div className="text-sm font-medium text-foreground">{format?.label}</div>
                            <div className="text-xs text-muted-foreground">{format?.description}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Date Range */}
                <div className="space-y-3">
                  <Select
                    label="Date Range"
                    options={dateRangeOptions}
                    value={exportConfig?.dateRange}
                    onChange={(value) => handleConfigChange('dateRange', value)}
                  />
                </div>

                {/* Report Content */}
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-foreground">Include in Report</h3>
                  <div className="space-y-2">
                    <Checkbox
                      label="Charts and Visualizations"
                      description="Include all charts and graphs from current view"
                      checked={exportConfig?.includeCharts}
                      onChange={(e) => handleConfigChange('includeCharts', e?.target?.checked)}
                    />
                    <Checkbox
                      label="Raw Data Tables"
                      description="Include underlying data in tabular format"
                      checked={exportConfig?.includeData}
                      onChange={(e) => handleConfigChange('includeData', e?.target?.checked)}
                    />
                    <Checkbox
                      label="Key Performance Metrics"
                      description="Include KPI summary and metrics panel"
                      checked={exportConfig?.includeMetrics}
                      onChange={(e) => handleConfigChange('includeMetrics', e?.target?.checked)}
                    />
                    <Checkbox
                      label="Predictive Insights"
                      description="Include AI-generated forecasts and predictions"
                      checked={exportConfig?.includePredictions}
                      onChange={(e) => handleConfigChange('includePredictions', e?.target?.checked)}
                    />
                  </div>
                </div>

                {/* Report Details */}
                <div className="space-y-3">
                  <Input
                    label="Report Title"
                    value={exportConfig?.reportTitle}
                    onChange={(e) => handleConfigChange('reportTitle', e?.target?.value)}
                    placeholder="Enter report title"
                  />
                </div>
              </div>
            </div>

            {/* Right Panel - Delivery & Schedule */}
            <div className="w-1/3 p-6 overflow-y-auto">
              <div className="space-y-6">
                {/* Delivery Options */}
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-foreground">Delivery</h3>
                  <Input
                    label="Email Recipient (Optional)"
                    type="email"
                    value={exportConfig?.recipientEmail}
                    onChange={(e) => handleConfigChange('recipientEmail', e?.target?.value)}
                    placeholder="recipient@example.com"
                    description="Leave empty to download directly"
                  />
                </div>

                {/* Schedule */}
                <div className="space-y-3">
                  <Select
                    label="Schedule Frequency"
                    options={scheduleOptions}
                    value={exportConfig?.scheduleFrequency}
                    onChange={(value) => handleConfigChange('scheduleFrequency', value)}
                    description="Set up recurring reports"
                  />
                </div>

                {/* Export Summary */}
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-foreground">Export Summary</h3>
                  <div className="p-3 bg-muted/50 border border-border rounded-lg space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Format:</span>
                      <span className="text-foreground font-medium">
                        {formatOptions?.find(f => f?.value === exportConfig?.format)?.label}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Date Range:</span>
                      <span className="text-foreground font-medium">
                        {dateRangeOptions?.find(d => d?.value === exportConfig?.dateRange)?.label}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Estimated Size:</span>
                      <span className="text-foreground font-medium">{getEstimatedSize()} MB</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Processing Time:</span>
                      <span className="text-foreground font-medium">~30 seconds</span>
                    </div>
                  </div>
                </div>

                {/* Recent Exports */}
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-foreground">Recent Exports</h3>
                  <div className="space-y-2">
                    {[
                      { name: 'Monthly Report - Nov 2024', date: '2 hours ago', size: '3.2 MB' },
                      { name: 'Executive Summary', date: '1 day ago', size: '1.8 MB' },
                      { name: 'Q4 Analysis', date: '3 days ago', size: '5.1 MB' }
                    ]?.map((export_, index) => (
                      <div key={index} className="p-2 bg-muted/30 rounded-lg">
                        <div className="text-sm font-medium text-foreground">{export_?.name}</div>
                        <div className="flex justify-between text-xs text-muted-foreground mt-1">
                          <span>{export_?.date}</span>
                          <span>{export_?.size}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-border bg-muted/30">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                {exportConfig?.scheduleFrequency !== 'none' ?'Report will be generated and delivered automatically' :'Report will be generated immediately'
                }
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="ghost" onClick={onClose}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleExport} 
                  iconName="Download" 
                  iconPosition="left"
                  loading={false}
                >
                  {exportConfig?.scheduleFrequency !== 'none' ? 'Schedule Export' : 'Export Now'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;