import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const TemplateLibrary = () => {
  const [templates, setTemplates] = useState([
    {
      id: 1,
      name: "Subscription Renewal Reminder",
      category: "Subscription",
      type: "email",
      subject: "Time to Renew Your Gym Membership!",
      content: `Hi {{firstName}},\n\nYour gym membership expires on {{expiryDate}}. Don't miss out on your fitness journey!\n\nRenew now and get 10% off your next subscription.\n\nBest regards,\nGymTracker Pro Team`,
      lastModified: new Date(Date.now() - 86400000),
      usage: 45,
      status: "active"
    },
    {
      id: 2,
      name: "Payment Due Notice",
      category: "Payment",
      type: "sms",
      subject: "",
      content: `Hi {{firstName}}, your payment of ${{amount}} is due on {{dueDate}}. Please pay to avoid service interruption. Pay now: {{paymentLink}}`,
      lastModified: new Date(Date.now() - 172800000),
      usage: 32,
      status: "active"
    },
    {
      id: 3,
      name: "Welcome New Member",
      category: "Onboarding",
      type: "email",
      subject: "Welcome to GymTracker Pro!",
      content: `Welcome {{firstName}}!\n\nWe're excited to have you join our fitness community. Your membership starts on {{startDate}}.\n\nHere's what you need to know:\n- Gym hours: 6 AM - 10 PM\n- Your membership ID: {{membershipId}}\n- Download our app for easy check-ins\n\nLet's achieve your fitness goals together!\n\nThe GymTracker Pro Team`,
      lastModified: new Date(Date.now() - 259200000),
      usage: 28,
      status: "active"
    },
    {
      id: 4,
      name: "Class Reminder",
      category: "Classes",
      type: "push",
      subject: "",
      content: `Don't forget! Your {{className}} class starts in 1 hour at {{classTime}}. See you there, {{firstName}}!`,
      lastModified: new Date(Date.now() - 345600000),
      usage: 67,
      status: "active"
    },
    {
      id: 5,
      name: "Membership Expired",
      category: "Subscription",
      type: "email",
      subject: "Your Membership Has Expired",
      content: `Hi {{firstName}},\n\nYour gym membership expired on {{expiryDate}}. We miss you!\n\nReactivate your membership today and get back to your fitness routine.\n\nSpecial offer: 15% off your first month back.\n\nContact us or visit our website to reactivate.\n\nBest regards,\nGymTracker Pro Team`,
      lastModified: new Date(Date.now() - 432000000),
      usage: 19,
      status: "draft"
    }
  ]);

  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    category: '',
    type: '',
    subject: '',
    content: ''
  });

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'Subscription', label: 'Subscription' },
    { value: 'Payment', label: 'Payment' },
    { value: 'Onboarding', label: 'Onboarding' },
    { value: 'Classes', label: 'Classes' },
    { value: 'Promotional', label: 'Promotional' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'email', label: 'Email' },
    { value: 'sms', label: 'SMS' },
    { value: 'push', label: 'Push Notification' }
  ];

  const mergeFields = [
    { field: '{{firstName}}', description: 'Client first name' },
    { field: '{{lastName}}', description: 'Client last name' },
    { field: '{{email}}', description: 'Client email address' },
    { field: '{{membershipId}}', description: 'Membership ID' },
    { field: '{{expiryDate}}', description: 'Subscription expiry date' },
    { field: '{{startDate}}', description: 'Subscription start date' },
    { field: '{{amount}}', description: 'Payment amount' },
    { field: '{{dueDate}}', description: 'Payment due date' },
    { field: '{{className}}', description: 'Class name' },
    { field: '{{classTime}}', description: 'Class time' },
    { field: '{{paymentLink}}', description: 'Payment link' }
  ];

  const filteredTemplates = templates?.filter(template => {
    const matchesCategory = filterCategory === 'all' || template?.category === filterCategory;
    const matchesType = filterType === 'all' || template?.type === filterType;
    const matchesSearch = template?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         template?.content?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    return matchesCategory && matchesType && matchesSearch;
  });

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setIsEditing(false);
  };

  const handleEditTemplate = (template) => {
    setSelectedTemplate(template);
    setEditForm({
      name: template?.name,
      category: template?.category,
      type: template?.type,
      subject: template?.subject,
      content: template?.content
    });
    setIsEditing(true);
  };

  const handleSaveTemplate = () => {
    if (selectedTemplate) {
      setTemplates(prev => prev?.map(t => 
        t?.id === selectedTemplate?.id 
          ? { ...t, ...editForm, lastModified: new Date() }
          : t
      ));
      setSelectedTemplate({ ...selectedTemplate, ...editForm });
      setIsEditing(false);
    }
  };

  const handleCreateTemplate = () => {
    const newTemplate = {
      id: Date.now(),
      name: "New Template",
      category: "Subscription",
      type: "email",
      subject: "",
      content: "",
      lastModified: new Date(),
      usage: 0,
      status: "draft"
    };
    setTemplates(prev => [newTemplate, ...prev]);
    handleEditTemplate(newTemplate);
  };

  const insertMergeField = (field) => {
    setEditForm(prev => ({
      ...prev,
      content: prev?.content + field
    }));
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'email': return 'Mail';
      case 'sms': return 'MessageSquare';
      case 'push': return 'Bell';
      default: return 'FileText';
    }
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Template Library</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Manage communication templates
            </p>
          </div>
          <Button variant="default" iconName="Plus" onClick={handleCreateTemplate}>
            New Template
          </Button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            type="search"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
          />
          <Select
            options={categoryOptions}
            value={filterCategory}
            onChange={setFilterCategory}
            placeholder="Filter by category"
          />
          <Select
            options={typeOptions}
            value={filterType}
            onChange={setFilterType}
            placeholder="Filter by type"
          />
        </div>
      </div>
      <div className="flex h-96">
        {/* Template List */}
        <div className="w-1/2 border-r border-border overflow-y-auto">
          <div className="p-4 space-y-2">
            {filteredTemplates?.map((template) => (
              <div
                key={template?.id}
                onClick={() => handleTemplateSelect(template)}
                className={`p-3 rounded-md cursor-pointer transition-hover ${
                  selectedTemplate?.id === template?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-muted'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Icon name={getTypeIcon(template?.type)} size={16} />
                    <span className="font-medium text-sm">{template?.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      template?.status === 'active' ?'bg-success text-success-foreground' :'bg-warning text-warning-foreground'
                    }`}>
                      {template?.status}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs opacity-80">
                  <span>{template?.category}</span>
                  <span>{template?.usage} uses</span>
                </div>
                <div className="text-xs opacity-60 mt-1">
                  Modified {formatDate(template?.lastModified)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Template Editor/Preview */}
        <div className="w-1/2 flex flex-col">
          {selectedTemplate ? (
            <>
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-foreground">{selectedTemplate?.name}</h3>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditTemplate(selectedTemplate)}
                      iconName="Edit"
                    >
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" iconName="Copy">
                      Duplicate
                    </Button>
                    <Button variant="outline" size="sm" iconName="Send">
                      Use Template
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {isEditing ? (
                  <div className="p-4 space-y-4">
                    <Input
                      label="Template Name"
                      value={editForm?.name}
                      onChange={(e) => setEditForm(prev => ({ ...prev, name: e?.target?.value }))}
                    />
                    
                    <div className="grid grid-cols-2 gap-4">
                      <Select
                        label="Category"
                        options={categoryOptions?.slice(1)}
                        value={editForm?.category}
                        onChange={(value) => setEditForm(prev => ({ ...prev, category: value }))}
                      />
                      <Select
                        label="Type"
                        options={typeOptions?.slice(1)}
                        value={editForm?.type}
                        onChange={(value) => setEditForm(prev => ({ ...prev, type: value }))}
                      />
                    </div>

                    {editForm?.type === 'email' && (
                      <Input
                        label="Subject Line"
                        value={editForm?.subject}
                        onChange={(e) => setEditForm(prev => ({ ...prev, subject: e?.target?.value }))}
                      />
                    )}

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Message Content
                      </label>
                      <textarea
                        value={editForm?.content}
                        onChange={(e) => setEditForm(prev => ({ ...prev, content: e?.target?.value }))}
                        className="w-full h-32 p-3 bg-background border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                        placeholder="Enter your message content..."
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Button variant="outline" onClick={() => setIsEditing(false)}>
                        Cancel
                      </Button>
                      <Button variant="default" onClick={handleSaveTemplate}>
                        Save Template
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="p-4">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Category</label>
                        <p className="text-foreground">{selectedTemplate?.category}</p>
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Type</label>
                        <div className="flex items-center space-x-2">
                          <Icon name={getTypeIcon(selectedTemplate?.type)} size={16} />
                          <span className="text-foreground capitalize">{selectedTemplate?.type}</span>
                        </div>
                      </div>

                      {selectedTemplate?.subject && (
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Subject</label>
                          <p className="text-foreground">{selectedTemplate?.subject}</p>
                        </div>
                      )}

                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Content</label>
                        <div className="mt-2 p-3 bg-muted rounded-md">
                          <pre className="text-sm text-foreground whitespace-pre-wrap font-sans">
                            {selectedTemplate?.content}
                          </pre>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Usage Count</label>
                          <p className="text-foreground">{selectedTemplate?.usage} times</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Last Modified</label>
                          <p className="text-foreground">{formatDate(selectedTemplate?.lastModified)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <Icon name="FileText" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">Select a Template</h3>
                <p className="text-muted-foreground">Choose a template from the list to view or edit</p>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Merge Fields Panel */}
      {isEditing && (
        <div className="border-t border-border p-4 bg-muted/30">
          <h4 className="text-sm font-medium text-foreground mb-3">Available Merge Fields</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {mergeFields?.map((field) => (
              <button
                key={field?.field}
                onClick={() => insertMergeField(field?.field)}
                className="p-2 text-xs bg-background border border-border rounded hover:bg-muted transition-hover text-left"
                title={field?.description}
              >
                <code className="text-primary">{field?.field}</code>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateLibrary;