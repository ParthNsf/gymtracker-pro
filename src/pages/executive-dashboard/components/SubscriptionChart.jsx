import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

import Button from '../../../components/ui/Button';

const SubscriptionChart = () => {
  const [chartType, setChartType] = useState('line');
  const [timeRange, setTimeRange] = useState('7d');

  const subscriptionData = [
    { name: 'Jan', active: 245, new: 32, expired: 8, revenue: 24500 },
    { name: 'Feb', active: 268, new: 28, expired: 5, revenue: 26800 },
    { name: 'Mar', active: 289, new: 35, expired: 14, revenue: 28900 },
    { name: 'Apr', active: 312, new: 41, expired: 18, revenue: 31200 },
    { name: 'May', active: 334, new: 38, expired: 16, revenue: 33400 },
    { name: 'Jun', active: 356, new: 45, expired: 23, revenue: 35600 },
    { name: 'Jul', active: 378, new: 42, expired: 20, revenue: 37800 }
  ];

  const subscriptionTypeData = [
    { name: 'Monthly', value: 156, color: '#2563EB' },
    { name: 'Quarterly', value: 89, color: '#059669' },
    { name: 'Annual', value: 133, color: '#7C3AED' }
  ];

  const chartTypes = [
    { type: 'line', label: 'Trend', icon: 'TrendingUp' },
    { type: 'bar', label: 'Compare', icon: 'BarChart3' },
    { type: 'pie', label: 'Distribution', icon: 'PieChart' }
  ];

  const timeRanges = [
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '90 Days' },
    { value: '1y', label: '1 Year' }
  ];

  const renderChart = () => {
    switch (chartType) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={subscriptionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-popover)', 
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="active" 
                stroke="var(--color-primary)" 
                strokeWidth={2}
                dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                name="Active Subscriptions"
              />
              <Line 
                type="monotone" 
                dataKey="new" 
                stroke="var(--color-success)" 
                strokeWidth={2}
                dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 4 }}
                name="New Subscriptions"
              />
            </LineChart>
          </ResponsiveContainer>
        );
      
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subscriptionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-popover)', 
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="active" fill="var(--color-primary)" name="Active" />
              <Bar dataKey="new" fill="var(--color-success)" name="New" />
              <Bar dataKey="expired" fill="var(--color-error)" name="Expired" />
            </BarChart>
          </ResponsiveContainer>
        );
      
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={subscriptionTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {subscriptionTypeData?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Subscription Analytics</h3>
          <div className="flex items-center space-x-2">
            <div className="flex items-center bg-muted rounded-lg p-1">
              {chartTypes?.map((type) => (
                <Button
                  key={type?.type}
                  variant={chartType === type?.type ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setChartType(type?.type)}
                  iconName={type?.icon}
                  className="px-3"
                >
                  {type?.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {timeRanges?.map((range) => (
            <Button
              key={range?.value}
              variant={timeRange === range?.value ? "outline" : "ghost"}
              size="sm"
              onClick={() => setTimeRange(range?.value)}
            >
              {range?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="p-6">
        {renderChart()}
      </div>
      <div className="px-6 pb-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">378</div>
            <div className="text-sm text-muted-foreground">Active Members</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">42</div>
            <div className="text-sm text-muted-foreground">New This Month</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-error">20</div>
            <div className="text-sm text-muted-foreground">Expired</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionChart;