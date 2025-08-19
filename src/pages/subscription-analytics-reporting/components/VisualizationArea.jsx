import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const VisualizationArea = () => {
  const [activeChart, setActiveChart] = useState('revenue_trend');
  const [chartPeriod, setChartPeriod] = useState('monthly');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const chartOptions = [
    { value: 'revenue_trend', label: 'Revenue Trends', icon: 'TrendingUp' },
    { value: 'subscription_growth', label: 'Subscription Growth', icon: 'Users' },
    { value: 'churn_analysis', label: 'Churn Analysis', icon: 'UserMinus' },
    { value: 'payment_methods', label: 'Payment Methods', icon: 'CreditCard' },
    { value: 'acquisition_channels', label: 'Acquisition Channels', icon: 'Target' },
    { value: 'cohort_analysis', label: 'Cohort Analysis', icon: 'Grid' }
  ];

  const periodOptions = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: 'yearly', label: 'Yearly' }
  ];

  // Mock data for different charts
  const revenueData = [
    { month: 'Jan', revenue: 32000, subscriptions: 180, churn: 5.2 },
    { month: 'Feb', revenue: 35000, subscriptions: 195, churn: 4.8 },
    { month: 'Mar', revenue: 38000, subscriptions: 210, churn: 4.1 },
    { month: 'Apr', revenue: 41000, subscriptions: 225, churn: 3.9 },
    { month: 'May', revenue: 43000, subscriptions: 240, churn: 3.5 },
    { month: 'Jun', revenue: 45000, subscriptions: 255, churn: 3.2 },
    { month: 'Jul', revenue: 47000, subscriptions: 270, churn: 2.9 },
    { month: 'Aug', revenue: 49000, subscriptions: 285, churn: 2.7 },
    { month: 'Sep', revenue: 51000, subscriptions: 300, churn: 2.5 },
    { month: 'Oct', revenue: 53000, subscriptions: 315, churn: 2.3 },
    { month: 'Nov', revenue: 55000, subscriptions: 330, churn: 2.1 },
    { month: 'Dec', revenue: 58000, subscriptions: 345, churn: 1.9 }
  ];

  const paymentMethodData = [
    { name: 'Credit Card', value: 45, color: '#2563EB' },
    { name: 'Debit Card', value: 30, color: '#059669' },
    { name: 'Bank Transfer', value: 15, color: '#7C3AED' },
    { name: 'Cash', value: 10, color: '#F59E0B' }
  ];

  const acquisitionData = [
    { channel: 'Walk-in', customers: 120, revenue: 18000 },
    { channel: 'Referral', customers: 95, revenue: 15200 },
    { channel: 'Online', customers: 80, revenue: 12800 },
    { channel: 'Social Media', customers: 65, revenue: 10400 },
    { channel: 'Advertising', customers: 45, revenue: 7200 }
  ];

  const cohortData = [
    { month: 'Jan', month1: 100, month2: 85, month3: 72, month4: 65, month5: 58, month6: 52 },
    { month: 'Feb', month1: 100, month2: 88, month3: 75, month4: 68, month5: 61, month6: 55 },
    { month: 'Mar', month1: 100, month2: 90, month3: 78, month4: 71, month5: 64, month6: 58 },
    { month: 'Apr', month1: 100, month2: 92, month3: 80, month4: 73, month5: 67, month6: 61 },
    { month: 'May', month1: 100, month2: 94, month3: 82, month4: 76, month5: 70, month6: 64 },
    { month: 'Jun', month1: 100, month2: 96, month3: 85, month4: 79, month5: 73, month6: 68 }
  ];

  const renderChart = () => {
    switch (activeChart) {
      case 'revenue_trend':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" stroke="#64748B" />
              <YAxis stroke="#64748B" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#2563EB" 
                fillOpacity={1} 
                fill="url(#revenueGradient)"
                name="Revenue ($)"
              />
            </AreaChart>
          </ResponsiveContainer>
        );

      case 'subscription_growth':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" stroke="#64748B" />
              <YAxis stroke="#64748B" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="subscriptions" 
                stroke="#059669" 
                strokeWidth={3}
                dot={{ fill: '#059669', strokeWidth: 2, r: 4 }}
                name="Active Subscriptions"
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'churn_analysis':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" stroke="#64748B" />
              <YAxis stroke="#64748B" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend />
              <Bar 
                dataKey="churn" 
                fill="#EF4444" 
                name="Churn Rate (%)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'payment_methods':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={paymentMethodData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
              >
                {paymentMethodData?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'acquisition_channels':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={acquisitionData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis type="number" stroke="#64748B" />
              <YAxis dataKey="channel" type="category" stroke="#64748B" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend />
              <Bar 
                dataKey="customers" 
                fill="#7C3AED" 
                name="New Customers"
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'cohort_analysis':
        return (
          <div className="p-4">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-foreground mb-2">Customer Retention Cohort</h3>
              <p className="text-sm text-muted-foreground">Percentage of customers retained over time by signup month</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-2 text-muted-foreground">Cohort</th>
                    <th className="text-center p-2 text-muted-foreground">Month 1</th>
                    <th className="text-center p-2 text-muted-foreground">Month 2</th>
                    <th className="text-center p-2 text-muted-foreground">Month 3</th>
                    <th className="text-center p-2 text-muted-foreground">Month 4</th>
                    <th className="text-center p-2 text-muted-foreground">Month 5</th>
                    <th className="text-center p-2 text-muted-foreground">Month 6</th>
                  </tr>
                </thead>
                <tbody>
                  {cohortData?.map((row, index) => (
                    <tr key={index} className="border-b border-border">
                      <td className="p-2 font-medium text-foreground">{row?.month}</td>
                      <td className="text-center p-2">
                        <span className="px-2 py-1 bg-success/20 text-success rounded text-xs">
                          {row?.month1}%
                        </span>
                      </td>
                      <td className="text-center p-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          row?.month2 >= 85 ? 'bg-success/20 text-success' : 
                          row?.month2 >= 70 ? 'bg-warning/20 text-warning' : 'bg-error/20 text-error'
                        }`}>
                          {row?.month2}%
                        </span>
                      </td>
                      <td className="text-center p-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          row?.month3 >= 75 ? 'bg-success/20 text-success' : 
                          row?.month3 >= 60 ? 'bg-warning/20 text-warning' : 'bg-error/20 text-error'
                        }`}>
                          {row?.month3}%
                        </span>
                      </td>
                      <td className="text-center p-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          row?.month4 >= 65 ? 'bg-success/20 text-success' : 
                          row?.month4 >= 50 ? 'bg-warning/20 text-warning' : 'bg-error/20 text-error'
                        }`}>
                          {row?.month4}%
                        </span>
                      </td>
                      <td className="text-center p-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          row?.month5 >= 60 ? 'bg-success/20 text-success' : 
                          row?.month5 >= 45 ? 'bg-warning/20 text-warning' : 'bg-error/20 text-error'
                        }`}>
                          {row?.month5}%
                        </span>
                      </td>
                      <td className="text-center p-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          row?.month6 >= 55 ? 'bg-success/20 text-success' : 
                          row?.month6 >= 40 ? 'bg-warning/20 text-warning' : 'bg-error/20 text-error'
                        }`}>
                          {row?.month6}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const currentChart = chartOptions?.find(chart => chart?.value === activeChart);

  return (
    <div className={`flex-1 bg-card border border-border rounded-lg ${isFullscreen ? 'fixed inset-4 z-1000' : ''}`}>
      {/* Chart Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon name={currentChart?.icon || 'BarChart3'} size={20} className="text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">{currentChart?.label}</h2>
              <p className="text-sm text-muted-foreground">
                Last updated: {new Date()?.toLocaleString()}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsFullscreen(!isFullscreen)}
              iconName={isFullscreen ? "Minimize2" : "Maximize2"}
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            />
            <Button
              variant="ghost"
              size="icon"
              iconName="Download"
              title="Export Chart"
            />
            <Button
              variant="ghost"
              size="icon"
              iconName="RefreshCw"
              title="Refresh Data"
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Select
              options={chartOptions}
              value={activeChart}
              onChange={setActiveChart}
              className="w-48"
            />
            <Select
              options={periodOptions}
              value={chartPeriod}
              onChange={setChartPeriod}
              className="w-32"
            />
          </div>

          <div className="flex items-center space-x-1">
            {chartOptions?.map((chart) => (
              <Button
                key={chart?.value}
                variant={activeChart === chart?.value ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveChart(chart?.value)}
                iconName={chart?.icon}
                title={chart?.label}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Chart Content */}
      <div className="p-4">
        <div className={`${isFullscreen ? 'h-[calc(100vh-200px)]' : 'h-96'} w-full`}>
          {renderChart()}
        </div>
      </div>
      {/* Chart Footer */}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center space-x-4">
            <span>Data Range: Last 12 months</span>
            <span>•</span>
            <span>Auto-refresh: Every 5 minutes</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="xs" iconName="Info">
              Chart Info
            </Button>
            <Button variant="ghost" size="xs" iconName="Share">
              Share
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualizationArea;