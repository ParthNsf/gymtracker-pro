import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ContactLogTab = ({ client, onAddContact }) => {
  const [newContactType, setNewContactType] = useState('email');
  const [newContactSubject, setNewContactSubject] = useState('');
  const [newContactMessage, setNewContactMessage] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const contactLog = [
    {
      id: 1,
      type: 'email',
      direction: 'outbound',
      subject: 'Welcome to GymTracker Pro!',
      message: `Dear ${client?.name || 'Member'},\n\nWelcome to our gym family! We're excited to have you on board. Your membership is now active and you can start using all our facilities.\n\nBest regards,\nGymTracker Pro Team`,timestamp: '2024-08-15T09:30:00',status: 'delivered',author: 'System',recipient: client?.email || 'member@email.com'
    },
    {
      id: 2,
      type: 'sms',direction: 'outbound',subject: 'Payment Reminder',message: 'Hi! Your monthly membership payment of $100 is due tomorrow. Please ensure your payment method is up to date. Thanks!',timestamp: '2024-08-10T14:15:00',status: 'delivered',author: 'John Smith',recipient: client?.phone || '+1234567890'
    },
    {
      id: 3,
      type: 'phone',direction: 'inbound',subject: 'Inquiry about Personal Training',message: 'Client called to inquire about personal training packages. Interested in 2x per week sessions focusing on strength training. Scheduled consultation with Sarah Johnson for next Tuesday.',timestamp: '2024-08-08T16:45:00',status: 'completed',author: 'Mike Wilson',duration: '8 minutes'
    },
    {
      id: 4,
      type: 'email',direction: 'inbound',subject: 'Equipment Feedback',
      message: `Hi,\n\nI wanted to provide some feedback about the new cardio equipment. The treadmills are great, but I noticed one of them (station 5) has been making unusual noises.\n\nThanks,\n${client?.name || 'Member'}`,
      timestamp: '2024-08-05T11:20:00',status: 'read',author: client?.name || 'Member',recipient: 'info@gymtracker.com'
    },
    {
      id: 5,
      type: 'sms',direction: 'outbound',subject: 'Class Reminder',message: 'Reminder: Your yoga class starts in 1 hour (7:00 PM). See you there!',timestamp: '2024-08-03T18:00:00',status: 'delivered',author: 'Lisa Davis',recipient: client?.phone || '+1234567890'
    }
  ];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'email':
        return 'Mail';
      case 'sms':
        return 'MessageSquare';
      case 'phone':
        return 'Phone';
      case 'in-person':
        return 'Users';
      default:
        return 'MessageCircle';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'email':
        return 'text-primary';
      case 'sms':
        return 'text-success';
      case 'phone':
        return 'text-accent';
      case 'in-person':
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-success text-success-foreground';
      case 'read':
        return 'bg-primary text-primary-foreground';
      case 'failed':
        return 'bg-error text-error-foreground';
      case 'pending':
        return 'bg-warning text-warning-foreground';
      case 'completed':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getDirectionIcon = (direction) => {
    return direction === 'inbound' ? 'ArrowDown' : 'ArrowUp';
  };

  const filteredContacts = contactLog?.filter(contact => {
    const matchesType = filterType === 'all' || contact?.type === filterType;
    const matchesSearch = contact?.subject?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         contact?.message?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    
    return matchesType && matchesSearch;
  });

  const handleAddContact = () => {
    if (newContactSubject?.trim() && newContactMessage?.trim()) {
      const contact = {
        type: newContactType,
        direction: 'outbound',
        subject: newContactSubject,
        message: newContactMessage,
        timestamp: new Date()?.toISOString(),
        status: 'pending',
        author: 'Current User', // This would come from auth context
        recipient: newContactType === 'email' ? client?.email : client?.phone
      };
      
      onAddContact(contact);
      setNewContactSubject('');
      setNewContactMessage('');
    }
  };

  if (!client) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Icon name="MessageCircle" size={48} className="mx-auto mb-3 text-muted-foreground" />
          <p className="text-muted-foreground">Select a client to view contact log</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Contact Log</h2>
          <p className="text-muted-foreground">Communication history with {client?.name}</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            iconName="Mail"
            iconPosition="left"
          >
            Send Email
          </Button>
          <Button
            variant="outline"
            iconName="MessageSquare"
            iconPosition="left"
          >
            Send SMS
          </Button>
        </div>
      </div>
      {/* Contact Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Mail" size={20} className="text-primary" />
            <h4 className="font-medium text-foreground">Emails</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {contactLog?.filter(c => c?.type === 'email')?.length}
          </p>
          <p className="text-xs text-muted-foreground">Total sent/received</p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="MessageSquare" size={20} className="text-success" />
            <h4 className="font-medium text-foreground">SMS</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {contactLog?.filter(c => c?.type === 'sms')?.length}
          </p>
          <p className="text-xs text-muted-foreground">Text messages</p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Phone" size={20} className="text-accent" />
            <h4 className="font-medium text-foreground">Phone Calls</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {contactLog?.filter(c => c?.type === 'phone')?.length}
          </p>
          <p className="text-xs text-muted-foreground">Voice contacts</p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Calendar" size={20} className="text-warning" />
            <h4 className="font-medium text-foreground">Last Contact</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">5 days</p>
          <p className="text-xs text-muted-foreground">Days ago</p>
        </div>
      </div>
      {/* Quick Contact Form */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="font-semibold text-foreground mb-4">Quick Contact</h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Contact Type</label>
              <select
                value={newContactType}
                onChange={(e) => setNewContactType(e?.target?.value)}
                className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="email">Email</option>
                <option value="sms">SMS</option>
                <option value="phone">Phone Call</option>
                <option value="in-person">In-Person</option>
              </select>
            </div>
            
            <Input
              label="Subject"
              type="text"
              value={newContactSubject}
              onChange={(e) => setNewContactSubject(e?.target?.value)}
              placeholder="Enter subject..."
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Message</label>
            <textarea
              value={newContactMessage}
              onChange={(e) => setNewContactMessage(e?.target?.value)}
              rows={4}
              placeholder="Enter your message..."
              className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
          </div>
          
          <div className="flex justify-end">
            <Button
              variant="default"
              iconName="Send"
              iconPosition="left"
              onClick={handleAddContact}
              disabled={!newContactSubject?.trim() || !newContactMessage?.trim()}
            >
              Send Message
            </Button>
          </div>
        </div>
      </div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
          />
        </div>
        
        <div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e?.target?.value)}
            className="px-3 py-2 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Types</option>
            <option value="email">Email</option>
            <option value="sms">SMS</option>
            <option value="phone">Phone</option>
            <option value="in-person">In-Person</option>
          </select>
        </div>
      </div>
      {/* Contact Timeline */}
      <div className="space-y-4">
        {filteredContacts?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="MessageCircle" size={48} className="mx-auto mb-3 text-muted-foreground" />
            <p className="text-muted-foreground">
              {searchQuery || filterType !== 'all' ? 'No contacts found matching your criteria.' : 'No contact history available.'}
            </p>
          </div>
        ) : (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
            
            <div className="space-y-6">
              {filteredContacts?.map((contact) => (
                <div key={contact?.id} className="relative flex items-start space-x-4">
                  {/* Timeline dot */}
                  <div className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full border-4 border-card bg-card ${getTypeColor(contact?.type)}`}>
                    <Icon name={getTypeIcon(contact?.type)} size={20} />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 bg-card border border-border rounded-lg p-4 shadow-subtle">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div>
                          <h4 className="font-semibold text-foreground">{contact?.subject}</h4>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Icon name={getDirectionIcon(contact?.direction)} size={14} />
                            <span>{contact?.direction === 'inbound' ? 'Received from' : 'Sent to'}</span>
                            <span>{contact?.direction === 'inbound' ? contact?.author : contact?.recipient}</span>
                            <span>•</span>
                            <span>{new Date(contact.timestamp)?.toLocaleString()}</span>
                            {contact?.duration && (
                              <>
                                <span>•</span>
                                <span>{contact?.duration}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(contact?.status)}`}>
                          {contact?.status?.charAt(0)?.toUpperCase() + contact?.status?.slice(1)}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="MoreHorizontal"
                        />
                      </div>
                    </div>
                    
                    <div className="bg-muted rounded-md p-3">
                      <p className="text-sm text-foreground whitespace-pre-wrap">{contact?.message}</p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Icon name={getTypeIcon(contact?.type)} size={12} />
                        <span>{contact?.type?.toUpperCase()}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {contact?.type === 'email' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            iconName="Reply"
                          >
                            Reply
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Copy"
                          title="Copy Message"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactLogTab;