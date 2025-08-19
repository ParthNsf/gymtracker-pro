import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const NotesTab = ({ client, userRole, onAddNote }) => {
  const [newNote, setNewNote] = useState('');
  const [noteCategory, setNoteCategory] = useState('general');
  const [isPrivate, setIsPrivate] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const notes = [
    {
      id: 1,
      content: `Client expressed interest in personal training sessions. Mentioned wanting to focus on strength training and weight loss. Recommended connecting with trainer Sarah Johnson.`,
      category: 'training',
      author: 'John Smith',
      authorRole: 'Manager',
      date: '2024-08-15T10:30:00',
      isPrivate: false,
      tags: ['personal-training', 'strength', 'weight-loss']
    },
    {
      id: 2,
      content: `Payment method updated from credit card ending in 4532 to bank transfer. Client mentioned preference for automatic deductions on the 15th of each month.`,
      category: 'billing',
      author: 'Mike Wilson',
      authorRole: 'Front Desk',
      date: '2024-08-10T14:15:00',
      isPrivate: false,
      tags: ['payment', 'billing', 'auto-pay']
    },
    {
      id: 3,
      content: `Client reported minor knee discomfort during leg exercises. Advised to consult with trainer before continuing high-impact activities. Medical clearance may be required.`,
      category: 'medical',
      author: 'Dr. Sarah Johnson',
      authorRole: 'Trainer',
      date: '2024-08-05T16:45:00',
      isPrivate: true,
      tags: ['medical', 'knee', 'injury-prevention']
    },
    {
      id: 4,
      content: `Excellent progress on fitness goals! Lost 15 lbs since joining. Client is very motivated and consistent with workouts. Considering upgrade to premium membership.`,
      category: 'progress',
      author: 'Lisa Davis',
      authorRole: 'Trainer',
      date: '2024-07-28T09:20:00',
      isPrivate: false,
      tags: ['progress', 'weight-loss', 'motivation']
    },
    {
      id: 5,
      content: `Client will be traveling for work from September 15-30. Requested to pause membership during this period. Arranged for temporary suspension.`,
      category: 'general',
      author: 'John Smith',
      authorRole: 'Manager',
      date: '2024-07-20T11:00:00',
      isPrivate: false,
      tags: ['travel', 'suspension', 'temporary']
    }
  ];

  const categories = [
    { value: 'general', label: 'General', icon: 'FileText', color: 'text-muted-foreground' },
    { value: 'training', label: 'Training', icon: 'Dumbbell', color: 'text-primary' },
    { value: 'billing', label: 'Billing', icon: 'CreditCard', color: 'text-success' },
    { value: 'medical', label: 'Medical', icon: 'Heart', color: 'text-error' },
    { value: 'progress', label: 'Progress', icon: 'TrendingUp', color: 'text-accent' },
    { value: 'complaint', label: 'Complaint', icon: 'AlertTriangle', color: 'text-warning' }
  ];

  const getCategoryInfo = (category) => {
    return categories?.find(cat => cat?.value === category) || categories?.[0];
  };

  const canViewPrivateNotes = userRole === 'owner' || userRole === 'manager';
  const canAddNotes = userRole === 'owner' || userRole === 'manager' || userRole === 'staff';

  const filteredNotes = notes?.filter(note => {
    // Filter out private notes if user doesn't have permission
    if (note?.isPrivate && !canViewPrivateNotes) return false;
    
    // Filter by category
    if (filterCategory !== 'all' && note?.category !== filterCategory) return false;
    
    // Filter by search query
    if (searchQuery && !note?.content?.toLowerCase()?.includes(searchQuery?.toLowerCase()) &&
        !note?.tags?.some(tag => tag?.toLowerCase()?.includes(searchQuery?.toLowerCase()))) {
      return false;
    }
    
    return true;
  });

  const handleAddNote = () => {
    if (newNote?.trim()) {
      const note = {
        content: newNote,
        category: noteCategory,
        isPrivate: isPrivate,
        author: 'Current User', // This would come from auth context
        authorRole: userRole,
        date: new Date()?.toISOString(),
        tags: []
      };
      
      onAddNote(note);
      setNewNote('');
      setNoteCategory('general');
      setIsPrivate(false);
    }
  };

  if (!client) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Icon name="FileText" size={48} className="mx-auto mb-3 text-muted-foreground" />
          <p className="text-muted-foreground">Select a client to view notes</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Client Notes</h2>
          <p className="text-muted-foreground">Communication log and important notes for {client?.name}</p>
        </div>
      </div>
      {/* Add New Note */}
      {canAddNotes && (
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="font-semibold text-foreground mb-4">Add New Note</h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Category</label>
                <select
                  value={noteCategory}
                  onChange={(e) => setNoteCategory(e?.target?.value)}
                  className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {categories?.map(category => (
                    <option key={category?.value} value={category?.value}>
                      {category?.label}
                    </option>
                  ))}
                </select>
              </div>
              
              {canViewPrivateNotes && (
                <div className="flex items-center space-x-2 pt-6">
                  <input
                    type="checkbox"
                    id="private-note"
                    checked={isPrivate}
                    onChange={(e) => setIsPrivate(e?.target?.checked)}
                    className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-ring"
                  />
                  <label htmlFor="private-note" className="text-sm text-foreground">
                    Private note (managers only)
                  </label>
                </div>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Note Content</label>
              <textarea
                value={newNote}
                onChange={(e) => setNewNote(e?.target?.value)}
                rows={4}
                placeholder="Enter your note here..."
                className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>
            
            <div className="flex justify-end">
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                onClick={handleAddNote}
                disabled={!newNote?.trim()}
              >
                Add Note
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search notes and tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
          />
        </div>
        
        <div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e?.target?.value)}
            className="px-3 py-2 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Categories</option>
            {categories?.map(category => (
              <option key={category?.value} value={category?.value}>
                {category?.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {/* Notes List */}
      <div className="space-y-4">
        {filteredNotes?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="FileText" size={48} className="mx-auto mb-3 text-muted-foreground" />
            <p className="text-muted-foreground">
              {searchQuery || filterCategory !== 'all' ? 'No notes found matching your criteria.' : 'No notes available for this client.'}
            </p>
          </div>
        ) : (
          filteredNotes?.map((note) => {
            const categoryInfo = getCategoryInfo(note?.category);
            
            return (
              <div key={note?.id} className="bg-card border border-border rounded-lg p-4 space-y-3">
                {/* Note Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg bg-muted ${categoryInfo?.color}`}>
                      <Icon name={categoryInfo?.icon} size={16} />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-foreground">{categoryInfo?.label}</span>
                        {note?.isPrivate && (
                          <span className="px-2 py-0.5 bg-warning text-warning-foreground text-xs rounded-full">
                            Private
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <span>{note?.author}</span>
                        <span>•</span>
                        <span>{note?.authorRole}</span>
                        <span>•</span>
                        <span>{new Date(note.date)?.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Edit"
                      title="Edit Note"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Trash2"
                      title="Delete Note"
                    />
                  </div>
                </div>
                {/* Note Content */}
                <div className="pl-11">
                  <p className="text-foreground leading-relaxed">{note?.content}</p>
                  
                  {/* Tags */}
                  {note?.tags && note?.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {note?.tags?.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
      {/* Notes Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-border">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="FileText" size={20} className="text-primary" />
            <h4 className="font-medium text-foreground">Total Notes</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">{notes?.length}</p>
          <p className="text-xs text-muted-foreground">All time notes</p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Calendar" size={20} className="text-success" />
            <h4 className="font-medium text-foreground">This Month</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">3</p>
          <p className="text-xs text-muted-foreground">Notes added</p>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Eye" size={20} className="text-accent" />
            <h4 className="font-medium text-foreground">Recent Activity</h4>
          </div>
          <p className="text-2xl font-bold text-foreground">2 days</p>
          <p className="text-xs text-muted-foreground">Since last note</p>
        </div>
      </div>
    </div>
  );
};

export default NotesTab;