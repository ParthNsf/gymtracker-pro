import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const DeliveryAnalytics = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('delivery');

  const timeRangeOptions = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' }
  ];

  const metricOptions = [
    { value: 'delivery', label: 'Delivery Rates' },
    { value: 'engagement', label: 'Engagement Rates' },
    { value: 'channel', label: 'Channel Performance' }
  ];

  // Mock analytics data
  const deliveryStats = {
    totalSent: 1247,
    delivered: 1189,
    failed: 58,
    pending: 23,
    deliveryRate: 95.3,
    openRate: 68.2,
    clickRate: 12.4,
    unsubscribeRate: 0.8
  };

  const dailyDeliveryData = [
    { date: '2025-08-11', sent: 145, delivered: 138, failed: 7, opened: 94, clicked: 18 },
    { date: '2025-08-12', sent: 167, delivered: 159, failed: 8, opened: 108, clicked: 21 },
    { date: '2025-08-13', sent: 189, delivered: 182, failed: 7, opened: 124, clicked: 23 },
    { date: '2025-08-14', sent: 203, delivered: 195, failed: 8, opened: 133, clicked: 25 },
    { date: '2025-08-15', sent: 178, delivered: 171, failed: 7, opened: 117, clicked: 20 },
    { date: '2025-08-16', sent: 192, delivered: 184, failed: 8, opened: 125, clicked: 24 },
    { date: '2025-08-17', sent: 173, delivered: 160, failed: 13, opened: 109, clicked: 19 }
  ];

  const channelPerformance = [
    { name: 'Email', sent: 856, delivered: 821, rate: 95.9, color: '#2563EB' },
    { name: 'SMS', sent: 267, delivered: 251, rate: 94.0, color: '#059669' },
    { name: 'Push', sent: 124, delivered: 117, rate: 94.4, color: '#7C3AED' }
  ];

  const templatePerformance = [
    { name: 'Subscription Renewal', sent: 345, opened: 234, clicked: 45, openRate: 67.8, clickRate: 13.0 },
    { name: 'Payment Reminder', sent: 289, opened: 198, clicked: 32, openRate: 68.5, clickRate: 11.1 },
    { name: 'Welcome Message', sent: 156, opened: 118, clicked: 28, openRate: 75.6, clickRate: 17.9 },
    { name: 'Class Reminder', sent: 234, opened: 167, clicked: 19, openRate: 71.4, clickRate: 8.1 },
    { name: 'Expiry Warning', sent: 223, opened: 142, clicked: 31, openRate: 63.7, clickRate: 13.9 }
  ];

  const formatDate = (dateStr) => {
    return new Date(dateStr)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const StatCard = ({ title, value, change, icon, color = "text-foreground" }) => (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className={`text-2xl font-semibold ${color}`}>{value}</p>
          {change && (
            <p className={`text-xs flex items-center mt-1 ${
              change > 0 ? 'text-success' : 'text-error'
            }`}>
              <Icon name={change > 0 ? 'TrendingUp' : 'TrendingDown'} size={12} className="mr-1" />
              {Math.abs(change)}% vs last period
            </p>
          )}
        </div>
        <div className="p-3 bg-muted rounded-lg">
          <Icon name={icon} size={24} className="text-muted-foreground" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Delivery Analytics</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Track notification performance and engagement
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Select
              options={timeRangeOptions}
              value={timeRange}
              onChange={setTimeRange}
            />
            <Button variant="outline" iconName="Download" size="sm">
              Export
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Total Sent"
            value={deliveryStats?.totalSent?.toLocaleString()}
            change={8.2}
            icon="Send"
          />
          <StatCard
            title="Delivery Rate"
            value={`${deliveryStats?.deliveryRate}%`}
            change={2.1}
            icon="CheckCircle"
            color="text-success"
          />
          <StatCard
            title="Open Rate"
            value={`${deliveryStats?.openRate}%`}
            change={-1.3}
            icon="Eye"
            color="text-primary"
          />
          <StatCard
            title="Click Rate"
            value={`${deliveryStats?.clickRate}%`}
            change={0.8}
            icon="MousePointer"
            color="text-accent"
          />
        </div>
      </div>
      <div className="p-6">
        <div className="mb-4">
          <Select
            options={metricOptions}
            value={selectedMetric}
            onChange={setSelectedMetric}
          />
        </div>

        {selectedMetric === 'delivery' && (
          <div className="space-y-6">
            {/* Delivery Trend Chart */}
            <div>
              <h3 className="text-lg font-medium text-foreground mb-4">Delivery Trends</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dailyDeliveryData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="date" 
                      tickFormatter={formatDate}
                      stroke="var(--color-muted-foreground)"
                    />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--color-popover)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '6px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="sent" 
                      stroke="var(--color-primary)" 
                      strokeWidth={2}
                      name="Sent"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="delivered" 
                      stroke="var(--color-success)" 
                      strokeWidth={2}
                      name="Delivered"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="failed" 
                      stroke="var(--color-error)" 
                      strokeWidth={2}
                      name="Failed"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Channel Performance */}
            <div>
              <h3 className="text-lg font-medium text-foreground mb-4">Channel Performance</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {channelPerformance?.map((channel) => (
                  <div key={channel?.name} className="bg-muted rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-foreground">{channel?.name}</h4>
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: channel?.color }} />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Sent</span>
                        <span className="text-foreground">{channel?.sent}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Delivered</span>
                        <span className="text-foreground">{channel?.delivered}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Rate</span>
                        <span className="text-success font-medium">{channel?.rate}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {selectedMetric === 'engagement' && (
          <div className="space-y-6">
            {/* Engagement Chart */}
            <div>
              <h3 className="text-lg font-medium text-foreground mb-4">Engagement Trends</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dailyDeliveryData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="date" 
                      tickFormatter={formatDate}
                      stroke="var(--color-muted-foreground)"
                    />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--color-popover)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '6px'
                      }}
                    />
                    <Bar dataKey="opened" fill="var(--color-primary)" name="Opened" />
                    <Bar dataKey="clicked" fill="var(--color-accent)" name="Clicked" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Template Performance Table */}
            <div>
              <h3 className="text-lg font-medium text-foreground mb-4">Template Performance</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="p-3 text-left text-sm font-medium text-foreground">Template</th>
                      <th className="p-3 text-left text-sm font-medium text-foreground">Sent</th>
                      <th className="p-3 text-left text-sm font-medium text-foreground">Opened</th>
                      <th className="p-3 text-left text-sm font-medium text-foreground">Clicked</th>
                      <th className="p-3 text-left text-sm font-medium text-foreground">Open Rate</th>
                      <th className="p-3 text-left text-sm font-medium text-foreground">Click Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {templatePerformance?.map((template, index) => (
                      <tr key={index} className="border-b border-border">
                        <td className="p-3 font-medium text-foreground">{template?.name}</td>
                        <td className="p-3 text-foreground">{template?.sent}</td>
                        <td className="p-3 text-foreground">{template?.opened}</td>
                        <td className="p-3 text-foreground">{template?.clicked}</td>
                        <td className="p-3">
                          <span className="text-primary font-medium">{template?.openRate}%</span>
                        </td>
                        <td className="p-3">
                          <span className="text-accent font-medium">{template?.clickRate}%</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {selectedMetric === 'channel' && (
          <div className="space-y-6">
            {/* Channel Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-foreground mb-4">Channel Distribution</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={channelPerformance}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="sent"
                        label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                      >
                        {channelPerformance?.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry?.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-foreground mb-4">Channel Comparison</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={channelPerformance} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis type="number" stroke="var(--color-muted-foreground)" />
                      <YAxis dataKey="name" type="category" stroke="var(--color-muted-foreground)" />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'var(--color-popover)',
                          border: '1px solid var(--color-border)',
                          borderRadius: '6px'
                        }}
                      />
                      <Bar dataKey="delivered" fill="var(--color-success)" name="Delivered" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-foreground">Quick Actions</h3>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" iconName="Settings">
                Configure Alerts
              </Button>
              <Button variant="outline" size="sm" iconName="BarChart3">
                Custom Report
              </Button>
              <Button variant="default" size="sm" iconName="Zap">
                Optimize Delivery
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryAnalytics;