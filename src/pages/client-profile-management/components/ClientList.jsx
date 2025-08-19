import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ClientList = ({ clients, selectedClient, onClientSelect, onAddClient }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredAndSortedClients = useMemo(() => {
    let filtered = clients?.filter(client => {
      const matchesSearch = client?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                           client?.email?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                           client?.phone?.includes(searchQuery);
      
      const matchesStatus = filterStatus === 'all' || client?.subscriptionStatus === filterStatus;
      
      return matchesSearch && matchesStatus;
    });

    return filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a?.name?.localeCompare(b?.name);
        case 'joinDate':
          return new Date(b.joinDate) - new Date(a.joinDate);
        case 'status':
          return a?.subscriptionStatus?.localeCompare(b?.subscriptionStatus);
        default:
          return 0;
      }
    });
  }, [clients, searchQuery, sortBy, filterStatus]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success';
      case 'expired':
        return 'bg-error';
      case 'pending':
        return 'bg-warning';
      case 'suspended':
        return 'bg-muted-foreground';
      default:
        return 'bg-muted-foreground';
    }
  };

  const getStatusText = (status) => {
    return status?.charAt(0)?.toUpperCase() + status?.slice(1);
  };

  return (
    <div className="h-full flex flex-col bg-card border-r border-border">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Clients</h2>
          <Button
            variant="default"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            onClick={onAddClient}
          >
            Add Client
          </Button>
        </div>

        {/* Search */}
        <Input
          type="search"
          placeholder="Search clients..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
          className="mb-3"
        />

        {/* Filters */}
        <div className="flex items-center space-x-2 mb-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e?.target?.value)}
            className="flex-1 px-3 py-1.5 bg-muted border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="name">Sort by Name</option>
            <option value="joinDate">Sort by Join Date</option>
            <option value="status">Sort by Status</option>
          </select>
        </div>

        <div className="flex items-center space-x-1">
          {['all', 'active', 'expired', 'pending', 'suspended']?.map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-2 py-1 text-xs rounded-md transition-hover ${
                filterStatus === status
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted-foreground hover:text-background'
              }`}
            >
              {status === 'all' ? 'All' : getStatusText(status)}
            </button>
          ))}
        </div>
      </div>
      {/* Client List */}
      <div className="flex-1 overflow-y-auto">
        {filteredAndSortedClients?.length === 0 ? (
          <div className="p-4 text-center">
            <Icon name="Users" size={48} className="mx-auto mb-3 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              {searchQuery ? 'No clients found matching your search.' : 'No clients found.'}
            </p>
          </div>
        ) : (
          <div className="p-2 space-y-1">
            {filteredAndSortedClients?.map((client) => (
              <div
                key={client?.id}
                onClick={() => onClientSelect(client)}
                className={`p-3 rounded-lg cursor-pointer transition-hover ${
                  selectedClient?.id === client?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-muted'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Image
                      src={client?.avatar}
                      alt={client?.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-card ${getStatusColor(client?.subscriptionStatus)}`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-medium text-sm truncate ${
                      selectedClient?.id === client?.id ? 'text-primary-foreground' : 'text-foreground'
                    }`}>
                      {client?.name}
                    </h3>
                    <p className={`text-xs truncate ${
                      selectedClient?.id === client?.id ? 'text-primary-foreground/80' : 'text-muted-foreground'
                    }`}>
                      {client?.email}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`text-xs ${
                        selectedClient?.id === client?.id ? 'text-primary-foreground/80' : 'text-muted-foreground'
                      }`}>
                        {getStatusText(client?.subscriptionStatus)}
                      </span>
                      {client?.hasUnreadMessages && (
                        <div className="w-2 h-2 bg-error rounded-full" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Footer Stats */}
      <div className="p-4 border-t border-border">
        <div className="text-xs text-muted-foreground">
          Showing {filteredAndSortedClients?.length} of {clients?.length} clients
        </div>
      </div>
    </div>
  );
};

export default ClientList;