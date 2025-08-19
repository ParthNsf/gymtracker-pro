import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ onMenuToggle, isMenuOpen = false }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { path: '/executive-dashboard', label: 'Dashboard', icon: 'BarChart3' },
    { path: '/client-subscription-management', label: 'Subscriptions', icon: 'CreditCard' },
    { path: '/client-profile-management', label: 'Clients', icon: 'Users' },
    { path: '/subscription-analytics-reporting', label: 'Analytics', icon: 'TrendingUp' },
  ];

  const moreItems = [
    { path: '/notification-alert-center', label: 'Notifications', icon: 'Bell' },
    { path: '/system-configuration-settings', label: 'Settings', icon: 'Settings' },
  ];

  const handleSearch = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      console.log('Searching for:', searchQuery);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Escape') {
      setIsSearchOpen(false);
      setSearchQuery('');
    }
    if ((e?.ctrlKey || e?.metaKey) && e?.key === 'k') {
      e?.preventDefault();
      setIsSearchOpen(true);
    }
  };

  React.useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isActive = (path) => location?.pathname === path;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-100 bg-card border-b border-border shadow-subtle">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Left Section - Logo and Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuToggle}
              className="lg:hidden"
              iconName="Menu"
            />
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                <Icon name="Dumbbell" size={20} color="white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold text-foreground">GymTracker Pro</h1>
              </div>
            </div>
          </div>

          {/* Center Section - Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <a
                key={item?.path}
                href={item?.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-hover ${
                  isActive(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </a>
            ))}
            
            {/* More Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-hover">
                <Icon name="MoreHorizontal" size={16} />
                <span>More</span>
              </button>
              
              <div className="absolute top-full right-0 mt-1 w-48 bg-popover border border-border rounded-md shadow-elevated opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-smooth z-110">
                <div className="py-1">
                  {moreItems?.map((item) => (
                    <a
                      key={item?.path}
                      href={item?.path}
                      className={`flex items-center space-x-2 px-3 py-2 text-sm hover:bg-muted transition-hover ${
                        isActive(item?.path)
                          ? 'bg-primary text-primary-foreground'
                          : 'text-popover-foreground'
                      }`}
                    >
                      <Icon name={item?.icon} size={16} />
                      <span>{item?.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Right Section - Search and Notifications */}
          <div className="flex items-center space-x-2">
            {/* Search Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(true)}
              className="hidden sm:flex"
              iconName="Search"
            />
            
            {/* Quick Search Shortcut (Desktop) */}
            <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 bg-muted rounded-md text-xs text-muted-foreground">
              <Icon name="Search" size={12} />
              <span>Search</span>
              <kbd className="px-1.5 py-0.5 bg-background border border-border rounded text-xs">⌘K</kbd>
            </div>

            {/* Notifications */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                iconName="Bell"
              />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full flex items-center justify-center">
                <span className="text-xs text-error-foreground font-medium">3</span>
              </div>
            </div>

            {/* User Menu */}
            <div className="relative group">
              <Button
                variant="ghost"
                size="icon"
                iconName="User"
              />
              
              <div className="absolute top-full right-0 mt-1 w-48 bg-popover border border-border rounded-md shadow-elevated opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-smooth z-110">
                <div className="py-1">
                  <div className="px-3 py-2 text-sm text-popover-foreground border-b border-border">
                    <div className="font-medium">John Doe</div>
                    <div className="text-xs text-muted-foreground">Gym Manager</div>
                  </div>
                  <a href="/profile" className="flex items-center space-x-2 px-3 py-2 text-sm text-popover-foreground hover:bg-muted transition-hover">
                    <Icon name="User" size={16} />
                    <span>Profile</span>
                  </a>
                  <a href="/settings" className="flex items-center space-x-2 px-3 py-2 text-sm text-popover-foreground hover:bg-muted transition-hover">
                    <Icon name="Settings" size={16} />
                    <span>Settings</span>
                  </a>
                  <button className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-popover-foreground hover:bg-muted transition-hover">
                    <Icon name="LogOut" size={16} />
                    <span>Sign out</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-1000 bg-black/50 backdrop-blur-sm">
          <div className="flex items-start justify-center pt-20 px-4">
            <div className="w-full max-w-lg bg-popover border border-border rounded-lg shadow-modal animate-scale-in">
              <form onSubmit={handleSearch} className="p-4">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon name="Search" size={20} className="text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search clients, subscriptions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e?.target?.value)}
                    className="flex-1 bg-transparent border-none outline-none text-popover-foreground placeholder:text-muted-foreground"
                    autoFocus
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsSearchOpen(false)}
                    iconName="X"
                  />
                </div>
                
                <div className="text-xs text-muted-foreground mb-3">
                  Recent searches
                </div>
                
                <div className="space-y-1">
                  {['John Smith', 'Premium Membership', 'Active Subscriptions']?.map((item, index) => (
                    <button
                      key={index}
                      type="button"
                      className="flex items-center space-x-3 w-full px-3 py-2 text-sm text-popover-foreground hover:bg-muted rounded-md transition-hover"
                      onClick={() => {
                        setSearchQuery(item);
                        handleSearch({ preventDefault: () => {} });
                      }}
                    >
                      <Icon name="Clock" size={16} className="text-muted-foreground" />
                      <span>{item}</span>
                    </button>
                  ))}
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {/* Notification Panel */}
      {isNotificationOpen && (
        <div className="fixed top-16 right-6 w-80 bg-popover border border-border rounded-lg shadow-elevated z-110 animate-fade-in">
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-popover-foreground">Notifications</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsNotificationOpen(false)}
                iconName="X"
              />
            </div>
          </div>
          
          <div className="max-h-96 overflow-y-auto">
            <div className="p-4 space-y-3">
              {[
                { type: 'warning', message: 'Payment overdue for John Smith', time: '2 min ago' },
                { type: 'success', message: 'New member registration completed', time: '5 min ago' },
                { type: 'info', message: 'System maintenance scheduled', time: '1 hour ago' },
              ]?.map((notification, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-muted rounded-md">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    notification?.type === 'warning' ? 'bg-warning' :
                    notification?.type === 'success' ? 'bg-success' : 'bg-primary'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm text-popover-foreground">{notification?.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{notification?.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-4 border-t border-border">
            <Button variant="outline" fullWidth>
              View all notifications
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;