import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MetricsPanel = ({ isCollapsed, onToggleCollapse }) => {
  const [selectedMetric, setSelectedMetric] = useState('revenue');
  const [timeframe, setTimeframe] = useState('month');

  const kpiMetrics = [
    {
      id: 'revenue',
      title: 'Total Revenue',
      value: '$45,280',
      change: '+12.5%',
      trend: 'up',
      icon: 'DollarSign',
      color: 'text-success'
    },
    {
      id: 'active_subs',
      title: 'Active Subscriptions',
      value: '1,247',
      change: '+8.3%',
      trend: 'up',
      icon: 'Users',
      color: 'text-primary'
    },
    {
      id: 'churn_rate',
      title: 'Churn Rate',
      value: '3.2%',
      change: '-0.8%',
      trend: 'down',
      icon: 'TrendingDown',
      color: 'text-success'
    },
    {
      id: 'avg_ltv',
      title: 'Avg. LTV',
      value: '$1,850',
      change: '+15.2%',
      trend: 'up',
      icon: 'Target',
      color: 'text-accent'
    },
    {
      id: 'new_signups',
      title: 'New Signups',
      value: '89',
      change: '+22.1%',
      trend: 'up',
      icon: 'UserPlus',
      color: 'text-secondary'
    },
    {
      id: 'renewal_rate',
      title: 'Renewal Rate',
      value: '87.5%',
      change: '+3.4%',
      trend: 'up',
      icon: 'RefreshCw',
      color: 'text-success'
    }
  ];

  const alertsData = [
    {
      id: 1,
      type: 'warning',
      title: 'High Churn Risk',
      message: '23 subscriptions expiring in 7 days',
      timestamp: '2 hours ago',
      priority: 'high'
    },
    {
      id: 2,
      type: 'success',
      title: 'Revenue Target',
      message: 'Monthly target achieved 5 days early',
      timestamp: '4 hours ago',
      priority: 'medium'
    },
    {
      id: 3,
      type: 'info',
      title: 'Seasonal Trend',
      message: 'Q4 signup increase detected',
      timestamp: '1 day ago',
      priority: 'low'
    }
  ];

  const predictiveInsights = [
    {
      title: 'Revenue Forecast',
      prediction: '$52,000',
      confidence: '94%',
      timeframe: 'Next Month',
      trend: 'up'
    },
    {
      title: 'Churn Prediction',
      prediction: '2.8%',
      confidence: '87%',
      timeframe: 'Next Month',
      trend: 'down'
    },
    {
      title: 'New Signups',
      prediction: '105',
      confidence: '91%',
      timeframe: 'Next Month',
      trend: 'up'
    }
  ];

  if (isCollapsed) {
    return (
      <div className="w-12 bg-card border-l border-border h-full flex flex-col items-center py-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
          iconName="ChevronLeft"
        />
        <div className="flex flex-col space-y-2 mt-4">
          <Button
            variant="ghost"
            size="icon"
            iconName="BarChart3"
            title="Metrics"
          />
          <Button
            variant="ghost"
            size="icon"
            iconName="Bell"
            title="Alerts"
          />
          <Button
            variant="ghost"
            size="icon"
            iconName="Zap"
            title="Insights"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-card border-l border-border h-full overflow-y-auto">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Key Metrics</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            iconName="ChevronRight"
          />
        </div>
        
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {['day', 'week', 'month', 'year']?.map((period) => (
            <Button
              key={period}
              variant={timeframe === period ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setTimeframe(period)}
              className="flex-1 capitalize"
            >
              {period}
            </Button>
          ))}
        </div>
      </div>
      <div className="p-4 space-y-6">
        {/* KPI Cards */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">Performance Indicators</h3>
          <div className="grid grid-cols-1 gap-3">
            {kpiMetrics?.map((metric) => (
              <div
                key={metric?.id}
                className={`p-3 bg-muted rounded-lg border transition-hover cursor-pointer ${
                  selectedMetric === metric?.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                }`}
                onClick={() => setSelectedMetric(metric?.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-1.5 rounded-md bg-background ${metric?.color}`}>
                    <Icon name={metric?.icon} size={14} />
                  </div>
                  <div className={`flex items-center space-x-1 text-xs ${
                    metric?.trend === 'up' ? 'text-success' : 'text-error'
                  }`}>
                    <Icon name={metric?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} size={12} />
                    <span>{metric?.change}</span>
                  </div>
                </div>
                <div className="text-lg font-semibold text-foreground">{metric?.value}</div>
                <div className="text-xs text-muted-foreground">{metric?.title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-foreground">Smart Alerts</h3>
            <Button variant="ghost" size="xs" iconName="Settings" />
          </div>
          <div className="space-y-2">
            {alertsData?.map((alert) => (
              <div
                key={alert?.id}
                className={`p-3 rounded-lg border ${
                  alert?.type === 'warning' ? 'bg-warning/10 border-warning/20' :
                  alert?.type === 'success'? 'bg-success/10 border-success/20' : 'bg-primary/10 border-primary/20'
                }`}
              >
                <div className="flex items-start space-x-2">
                  <div className={`p-1 rounded-full ${
                    alert?.type === 'warning' ? 'bg-warning text-warning-foreground' :
                    alert?.type === 'success' ? 'bg-success text-success-foreground' :
                    'bg-primary text-primary-foreground'
                  }`}>
                    <Icon 
                      name={
                        alert?.type === 'warning' ? 'AlertTriangle' :
                        alert?.type === 'success' ? 'CheckCircle' : 'Info'
                      } 
                      size={12} 
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-foreground">{alert?.title}</div>
                    <div className="text-xs text-muted-foreground mt-1">{alert?.message}</div>
                    <div className="text-xs text-muted-foreground mt-1">{alert?.timestamp}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" fullWidth>
            View All Alerts
          </Button>
        </div>

        {/* Predictive Insights */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-foreground">Predictive Insights</h3>
            <Button variant="ghost" size="xs" iconName="Zap" />
          </div>
          <div className="space-y-3">
            {predictiveInsights?.map((insight, index) => (
              <div key={index} className="p-3 bg-accent/5 border border-accent/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-foreground">{insight?.title}</div>
                  <div className={`flex items-center space-x-1 text-xs ${
                    insight?.trend === 'up' ? 'text-success' : 'text-error'
                  }`}>
                    <Icon name={insight?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} size={12} />
                  </div>
                </div>
                <div className="text-lg font-semibold text-accent">{insight?.prediction}</div>
                <div className="flex items-center justify-between mt-2">
                  <div className="text-xs text-muted-foreground">{insight?.timeframe}</div>
                  <div className="text-xs text-accent">{insight?.confidence} confidence</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Options */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h3 className="text-sm font-medium text-foreground">Export & Reports</h3>
          <div className="space-y-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              iconPosition="left"
              fullWidth
              className="justify-start"
            >
              Export Current View
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="FileText"
              iconPosition="left"
              fullWidth
              className="justify-start"
            >
              Generate Report
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Calendar"
              iconPosition="left"
              fullWidth
              className="justify-start"
            >
              Schedule Report
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsPanel;