import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isOpen = false, onClose, isCollapsed = false, onToggleCollapse }) => {
  const [recentClients, setRecentClients] = useState([
    { id: 1, name: 'John Smith', status: 'active' },
    { id: 2, name: 'Sarah Johnson', status: 'pending' },
    { id: 3, name: 'Mike Wilson', status: 'expired' },
  ]);
  const [quickSearchQuery, setQuickSearchQuery] = useState('');
  const [isQuickSearchExpanded, setIsQuickSearchExpanded] = useState(false);
  const location = useLocation();

  const navigationItems = [
    {
      section: 'Overview',
      items: [
        { path: '/executive-dashboard', label: 'Dashboard', icon: 'BarChart3', badge: null },
      ]
    },
    {
      section: 'Client Management',
      items: [
        { path: '/client-subscription-management', label: 'Subscriptions', icon: 'CreditCard', badge: '12' },
        { path: '/client-profile-management', label: 'Client Profiles', icon: 'Users', badge: null },
      ]
    },
    {
      section: 'Business Intelligence',
      items: [
        { path: '/subscription-analytics-reporting', label: 'Analytics & Reports', icon: 'TrendingUp', badge: null },
      ]
    },
    {
      section: 'System',
      items: [
        { path: '/notification-alert-center', label: 'Notifications', icon: 'Bell', badge: '3' },
        { path: '/system-configuration-settings', label: 'Settings', icon: 'Settings', badge: null },
      ]
    }
  ];

  const isActive = (path) => location?.pathname === path;

  const handleQuickSearch = (e) => {
    e?.preventDefault();
    if (quickSearchQuery?.trim()) {
      console.log('Quick search for:', quickSearchQuery);
      setQuickSearchQuery('');
      setIsQuickSearchExpanded(false);
    }
  };

  const handleClientClick = (client) => {
    console.log('Navigate to client:', client);
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isOpen) {
        onClose();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen, onClose]);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-card border-r border-border">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!isCollapsed && (
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
              <Icon name="Dumbbell" size={20} color="white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">GymTracker Pro</h1>
            </div>
          </div>
        )}
        
        {isCollapsed && (
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg mx-auto">
            <Icon name="Dumbbell" size={20} color="white" />
          </div>
        )}

        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="hidden lg:flex"
            iconName={isCollapsed ? "ChevronRight" : "ChevronLeft"}
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="lg:hidden"
            iconName="X"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-6">
        {navigationItems?.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            {!isCollapsed && (
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                {section?.section}
              </h3>
            )}
            
            <div className="space-y-1">
              {section?.items?.map((item) => (
                <a
                  key={item?.path}
                  href={item?.path}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-hover group ${
                    isActive(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  } ${isCollapsed ? 'justify-center' : ''}`}
                  title={isCollapsed ? item?.label : ''}
                >
                  <Icon name={item?.icon} size={18} />
                  {!isCollapsed && (
                    <>
                      <span className="flex-1">{item?.label}</span>
                      {item?.badge && (
                        <span className={`px-2 py-0.5 text-xs rounded-full ${
                          isActive(item?.path)
                            ? 'bg-primary-foreground text-primary'
                            : 'bg-muted text-muted-foreground group-hover:bg-background'
                        }`}>
                          {item?.badge}
                        </span>
                      )}
                    </>
                  )}
                  
                  {isCollapsed && item?.badge && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-popover border border-border rounded-md shadow-elevated opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-smooth z-110">
                      <div className="text-xs text-popover-foreground whitespace-nowrap">
                        {item?.label}
                        {item?.badge && (
                          <span className="ml-2 px-1.5 py-0.5 bg-muted text-muted-foreground rounded-full">
                            {item?.badge}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </a>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Quick Client Lookup Widget */}
      {!isCollapsed && (
        <div className="p-4 border-t border-border">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-foreground">Quick Client Lookup</h4>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsQuickSearchExpanded(!isQuickSearchExpanded)}
                iconName={isQuickSearchExpanded ? "ChevronDown" : "ChevronUp"}
              />
            </div>

            {isQuickSearchExpanded && (
              <form onSubmit={handleQuickSearch} className="space-y-3">
                <div className="relative">
                  <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search clients..."
                    value={quickSearchQuery}
                    onChange={(e) => setQuickSearchQuery(e?.target?.value)}
                    className="w-full pl-9 pr-3 py-2 bg-muted border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth"
                  />
                </div>
              </form>
            )}

            <div className="space-y-1">
              <div className="text-xs text-muted-foreground mb-2">Recent Clients</div>
              {recentClients?.map((client) => (
                <button
                  key={client?.id}
                  onClick={() => handleClientClick(client)}
                  className="flex items-center justify-between w-full px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md transition-hover"
                >
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                      <Icon name="User" size={12} className="text-muted-foreground" />
                    </div>
                    <span className="truncate">{client?.name}</span>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    client?.status === 'active' ? 'bg-success' :
                    client?.status === 'pending' ? 'bg-warning' : 'bg-error'
                  }`} />
                </button>
              ))}
            </div>

            <Button variant="outline" fullWidth className="text-xs">
              View All Clients
            </Button>
          </div>
        </div>
      )}

      {/* Collapsed Footer */}
      {isCollapsed && (
        <div className="p-4 border-t border-border">
          <div className="flex flex-col items-center space-y-2">
            <Button
              variant="ghost"
              size="icon"
              title="Quick Client Lookup"
              iconName="Search"
            />
            <Button
              variant="ghost"
              size="icon"
              title="Recent Activity"
              iconName="Clock"
            />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:block fixed left-0 top-0 bottom-0 z-90 transition-smooth ${
        isCollapsed ? 'w-16' : 'w-72'
      }`}>
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-200">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 animate-slide-in">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

export default Sidebar;