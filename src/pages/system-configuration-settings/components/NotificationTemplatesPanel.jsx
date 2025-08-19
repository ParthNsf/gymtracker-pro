import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const NotificationTemplatesPanel = ({ onSave }) => {
  const [templates, setTemplates] = useState([
    {
      id: 1,
      name: "Welcome Email",
      type: "email",
      category: "onboarding",
      subject: "Welcome to {{gym_name}}!",
      content: `Dear {{member_name}},\n\nWelcome to {{gym_name}}! We're excited to have you as part of our fitness community.\n\nYour membership details:\n- Plan: {{subscription_type}}\n- Start Date: {{start_date}}\n- Member ID: {{member_id}}\n\nTo get started, please visit our facility during business hours and our staff will give you a complete tour.\n\nBest regards,\nThe {{gym_name}} Team`,
      isActive: true,
      lastModified: new Date(Date.now() - 86400000),
      triggers: ["member_signup"]
    },
    {
      id: 2,
      name: "Payment Reminder",
      type: "email",
      category: "billing",
      subject: "Payment Due - {{gym_name}}",
      content: `Hi {{member_name}},\n\nThis is a friendly reminder that your payment of ${{amount}} for your {{subscription_type}} membership is due on {{due_date}}.\n\nTo avoid any interruption to your membership, please ensure your payment is processed by the due date.\n\nIf you have any questions, please contact us at {{gym_phone}} or {{gym_email}}.\n\nThank you,\n{{gym_name}}`,
      isActive: true,
      lastModified: new Date(Date.now() - 172800000),
      triggers: ["payment_due"]
    },
    {
      id: 3,
      name: "Membership Expiring SMS",
      type: "sms",
      category: "membership",
      subject: "",
      content: `Hi {{member_name}}! Your {{gym_name}} membership expires on {{expiry_date}}. Renew now to continue enjoying our facilities. Call {{gym_phone}} or visit us today!`,
      isActive: true,
      lastModified: new Date(Date.now() - 259200000),
      triggers: ["membership_expiring"]
    },
    {
      id: 4,
      name: "Payment Failed",
      type: "email",
      category: "billing",
      subject: "Payment Failed - Action Required",
      content: `Dear {{member_name}},\n\nWe were unable to process your payment of ${{amount}} for your {{subscription_type}} membership.\n\nReason: {{failure_reason}}\n\nPlease update your payment information or contact us at {{gym_phone}} to resolve this issue within {{grace_period}} days to avoid suspension of your membership.\n\nUpdate Payment: {{payment_link}}\n\nThank you,\n{{gym_name}} Billing Team`,
      isActive: true,
      lastModified: new Date(Date.now() - 345600000),
      triggers: ["payment_failed"]
    }
  ]);

  const [editingTemplate, setEditingTemplate] = useState(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [previewData, setPreviewData] = useState({
    member_name: "John Smith",
    gym_name: "FitLife Gym & Wellness Center",
    subscription_type: "Premium Monthly",
    start_date: "January 15, 2025",
    member_id: "FL001234",
    amount: "79.99",
    due_date: "February 15, 2025",
    expiry_date: "February 15, 2025",
    gym_phone: "+1 (555) 123-4567",
    gym_email: "info@fitlifegym.com",
    failure_reason: "Insufficient funds",
    grace_period: "3",
    payment_link: "https://fitlifegym.com/payment"
  });
  const [isLoading, setIsLoading] = useState(false);

  const templateTypes = [
    { value: "email", label: "Email" },
    { value: "sms", label: "SMS" },
    { value: "push", label: "Push Notification" }
  ];

  const templateCategories = [
    { value: "onboarding", label: "Onboarding" },
    { value: "billing", label: "Billing" },
    { value: "membership", label: "Membership" },
    { value: "marketing", label: "Marketing" },
    { value: "system", label: "System" }
  ];

  const availableTriggers = [
    { value: "member_signup", label: "Member Signup" },
    { value: "payment_due", label: "Payment Due" },
    { value: "payment_failed", label: "Payment Failed" },
    { value: "payment_success", label: "Payment Success" },
    { value: "membership_expiring", label: "Membership Expiring" },
    { value: "membership_expired", label: "Membership Expired" },
    { value: "membership_renewed", label: "Membership Renewed" },
    { value: "account_suspended", label: "Account Suspended" },
    { value: "account_reactivated", label: "Account Reactivated" }
  ];

  const mergeFields = [
    { field: "{{member_name}}", description: "Member\'s full name" },
    { field: "{{member_email}}", description: "Member\'s email address" },
    { field: "{{member_id}}", description: "Unique member ID" },
    { field: "{{gym_name}}", description: "Gym name" },
    { field: "{{gym_phone}}", description: "Gym phone number" },
    { field: "{{gym_email}}", description: "Gym email address" },
    { field: "{{subscription_type}}", description: "Subscription plan name" },
    { field: "{{amount}}", description: "Payment amount" },
    { field: "{{due_date}}", description: "Payment due date" },
    { field: "{{start_date}}", description: "Membership start date" },
    { field: "{{expiry_date}}", description: "Membership expiry date" },
    { field: "{{payment_link}}", description: "Payment portal link" }
  ];

  const handleCreateNew = () => {
    const newTemplate = {
      id: Date.now(),
      name: "",
      type: "email",
      category: "onboarding",
      subject: "",
      content: "",
      isActive: true,
      lastModified: new Date(),
      triggers: []
    };
    setEditingTemplate(newTemplate);
  };

  const handleEdit = (template) => {
    setEditingTemplate({ ...template });
  };

  const handleSaveTemplate = () => {
    if (editingTemplate?.id && templates?.find(t => t?.id === editingTemplate?.id)) {
      setTemplates(prev =>
        prev?.map(t => t?.id === editingTemplate?.id ? { ...editingTemplate, lastModified: new Date() } : t)
      );
    } else {
      setTemplates(prev => [...prev, { ...editingTemplate, lastModified: new Date() }]);
    }
    setEditingTemplate(null);
  };

  const handleDeleteTemplate = (id) => {
    setTemplates(prev => prev?.filter(t => t?.id !== id));
  };

  const handleToggleActive = (id) => {
    setTemplates(prev =>
      prev?.map(t => t?.id === id ? { ...t, isActive: !t?.isActive } : t)
    );
  };

  const insertMergeField = (field) => {
    if (editingTemplate) {
      const textarea = document.querySelector('textarea[name="content"]');
      if (textarea) {
        const start = textarea?.selectionStart;
        const end = textarea?.selectionEnd;
        let content = editingTemplate?.content;
        const newContent = content?.substring(0, start) + field + content?.substring(end);
        setEditingTemplate(prev => ({ ...prev, content: newContent }));
        
        setTimeout(() => {
          textarea?.focus();
          textarea?.setSelectionRange(start + field?.length, start + field?.length);
        }, 0);
      }
    }
  };

  const renderPreview = (template) => {
    let content = template?.content;
    let subject = template?.subject;
    
    Object.entries(previewData)?.forEach(([key, value]) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      content = content?.replace(regex, value);
      subject = subject?.replace(regex, value);
    });

    return { content, subject };
  };

  const handleSaveAll = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      onSave(templates);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Notification Templates</h3>
          <p className="text-sm text-muted-foreground">Manage email, SMS, and push notification templates</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={() => setPreviewMode(!previewMode)}
            iconName={previewMode ? "Edit" : "Eye"}
          >
            {previewMode ? "Edit Mode" : "Preview Mode"}
          </Button>
          <Button
            onClick={handleCreateNew}
            iconName="Plus"
          >
            New Template
          </Button>
          <Button
            variant="secondary"
            onClick={handleSaveAll}
            loading={isLoading}
            iconName="Save"
          >
            Save All
          </Button>
        </div>
      </div>
      {/* Templates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {templates?.map((template) => (
          <div
            key={template?.id}
            className={`bg-card border rounded-lg p-6 transition-hover ${
              template?.isActive ? 'border-border' : 'border-muted bg-muted/50'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-semibold text-foreground">{template?.name}</h4>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    template?.type === 'email' ? 'bg-blue-100 text-blue-600' :
                    template?.type === 'sms' ? 'bg-green-100 text-green-600' : 'bg-purple-100 text-purple-600'
                  }`}>
                    {template?.type?.toUpperCase()}
                  </span>
                  {!template?.isActive && (
                    <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
                      Inactive
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground capitalize">{template?.category}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Modified: {template?.lastModified?.toLocaleDateString()}
                </p>
              </div>
              
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleToggleActive(template?.id)}
                  iconName={template?.isActive ? "ToggleRight" : "ToggleLeft"}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleEdit(template)}
                  iconName="Edit2"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDeleteTemplate(template?.id)}
                  iconName="Trash2"
                />
              </div>
            </div>

            {template?.subject && (
              <div className="mb-3">
                <div className="text-xs text-muted-foreground mb-1">Subject:</div>
                <div className="text-sm text-foreground font-medium">
                  {previewMode ? renderPreview(template)?.subject : template?.subject}
                </div>
              </div>
            )}

            <div className="mb-4">
              <div className="text-xs text-muted-foreground mb-1">Content Preview:</div>
              <div className="text-sm text-foreground bg-muted rounded-md p-3 max-h-32 overflow-y-auto">
                {previewMode ? 
                  renderPreview(template)?.content?.split('\n')?.map((line, i) => (
                    <div key={i}>{line}</div>
                  )) :
                  template?.content?.substring(0, 150) + (template?.content?.length > 150 ? '...' : '')
                }
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              {template?.triggers?.map((trigger) => (
                <span
                  key={trigger}
                  className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
                >
                  {availableTriggers?.find(t => t?.value === trigger)?.label || trigger}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      {/* Edit Template Modal */}
      {editingTemplate && (
        <div className="fixed inset-0 z-1000 bg-black/50 backdrop-blur-sm">
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-4xl bg-popover border border-border rounded-lg shadow-modal max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-popover-foreground">
                    {editingTemplate?.id && templates?.find(t => t?.id === editingTemplate?.id) ? 'Edit Template' : 'Create New Template'}
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setEditingTemplate(null)}
                    iconName="X"
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Template Form */}
                  <div className="lg:col-span-2 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Template Name"
                        type="text"
                        value={editingTemplate?.name}
                        onChange={(e) => setEditingTemplate(prev => ({ ...prev, name: e?.target?.value }))}
                        placeholder="e.g., Welcome Email"
                        required
                      />

                      <Select
                        label="Type"
                        options={templateTypes}
                        value={editingTemplate?.type}
                        onChange={(value) => setEditingTemplate(prev => ({ ...prev, type: value }))}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Select
                        label="Category"
                        options={templateCategories}
                        value={editingTemplate?.category}
                        onChange={(value) => setEditingTemplate(prev => ({ ...prev, category: value }))}
                        required
                      />

                      <div>
                        <label className="block text-sm font-medium text-popover-foreground mb-2">Triggers</label>
                        <div className="space-y-2 max-h-32 overflow-y-auto border border-border rounded-md p-2">
                          {availableTriggers?.map((trigger) => (
                            <label key={trigger?.value} className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                checked={editingTemplate?.triggers?.includes(trigger?.value)}
                                onChange={(e) => {
                                  if (e?.target?.checked) {
                                    setEditingTemplate(prev => ({
                                      ...prev,
                                      triggers: [...prev?.triggers, trigger?.value]
                                    }));
                                  } else {
                                    setEditingTemplate(prev => ({
                                      ...prev,
                                      triggers: prev?.triggers?.filter(t => t !== trigger?.value)
                                    }));
                                  }
                                }}
                                className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                              />
                              <span className="text-sm text-popover-foreground">{trigger?.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>

                    {editingTemplate?.type === 'email' && (
                      <Input
                        label="Subject Line"
                        type="text"
                        value={editingTemplate?.subject}
                        onChange={(e) => setEditingTemplate(prev => ({ ...prev, subject: e?.target?.value }))}
                        placeholder="Enter email subject"
                        required
                      />
                    )}

                    <div>
                      <label className="block text-sm font-medium text-popover-foreground mb-2">
                        Content {editingTemplate?.type === 'sms' && '(160 characters max)'}
                      </label>
                      <textarea
                        name="content"
                        value={editingTemplate?.content}
                        onChange={(e) => setEditingTemplate(prev => ({ ...prev, content: e?.target?.value }))}
                        placeholder="Enter template content..."
                        rows={editingTemplate?.type === 'sms' ? 4 : 12}
                        maxLength={editingTemplate?.type === 'sms' ? 160 : undefined}
                        className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-popover-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                        required
                      />
                      {editingTemplate?.type === 'sms' && (
                        <div className="text-xs text-muted-foreground mt-1">
                          {editingTemplate?.content?.length}/160 characters
                        </div>
                      )}
                    </div>

                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={editingTemplate?.isActive}
                        onChange={(e) => setEditingTemplate(prev => ({ ...prev, isActive: e?.target?.checked }))}
                        className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                      />
                      <span className="text-sm text-popover-foreground">Active</span>
                    </label>
                  </div>

                  {/* Merge Fields & Preview */}
                  <div className="space-y-4">
                    <div className="bg-muted rounded-lg p-4">
                      <h4 className="text-sm font-medium text-popover-foreground mb-3">Merge Fields</h4>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {mergeFields?.map((field) => (
                          <button
                            key={field?.field}
                            type="button"
                            onClick={() => insertMergeField(field?.field)}
                            className="w-full text-left p-2 text-xs bg-background border border-border rounded hover:bg-card transition-hover"
                          >
                            <div className="font-mono text-primary">{field?.field}</div>
                            <div className="text-muted-foreground">{field?.description}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bg-muted rounded-lg p-4">
                      <h4 className="text-sm font-medium text-popover-foreground mb-3">Live Preview</h4>
                      <div className="bg-background border border-border rounded-md p-3 text-xs">
                        {editingTemplate?.subject && (
                          <div className="mb-2">
                            <div className="text-muted-foreground">Subject:</div>
                            <div className="font-medium">{renderPreview(editingTemplate)?.subject}</div>
                          </div>
                        )}
                        <div className="text-muted-foreground mb-1">Content:</div>
                        <div className="whitespace-pre-wrap max-h-32 overflow-y-auto">
                          {renderPreview(editingTemplate)?.content}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-3 mt-8 pt-6 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={() => setEditingTemplate(null)}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSaveTemplate}
                    iconName="Save"
                  >
                    Save Template
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationTemplatesPanel;