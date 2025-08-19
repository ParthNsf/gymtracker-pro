import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const PersonalDetailsTab = ({ client, onSave, userRole }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: client?.name || '',
    email: client?.email || '',
    phone: client?.phone || '',
    dateOfBirth: client?.dateOfBirth || '',
    address: client?.address || '',
    city: client?.city || '',
    state: client?.state || '',
    zipCode: client?.zipCode || '',
    emergencyContactName: client?.emergencyContactName || '',
    emergencyContactPhone: client?.emergencyContactPhone || '',
    emergencyContactRelation: client?.emergencyContactRelation || '',
    medicalConditions: client?.medicalConditions || '',
    allergies: client?.allergies || '',
    medications: client?.medications || '',
    fitnessGoals: client?.fitnessGoals || '',
    preferredTrainer: client?.preferredTrainer || '',
    membershipType: client?.membershipType || '',
    marketingOptIn: client?.marketingOptIn || false,
    waiverSigned: client?.waiverSigned || false
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.name?.trim()) newErrors.name = 'Name is required';
    if (!formData?.email?.trim()) newErrors.email = 'Email is required';
    if (!formData?.phone?.trim()) newErrors.phone = 'Phone is required';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData?.email && !emailRegex?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      onSave(formData);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: client?.name || '',
      email: client?.email || '',
      phone: client?.phone || '',
      dateOfBirth: client?.dateOfBirth || '',
      address: client?.address || '',
      city: client?.city || '',
      state: client?.state || '',
      zipCode: client?.zipCode || '',
      emergencyContactName: client?.emergencyContactName || '',
      emergencyContactPhone: client?.emergencyContactPhone || '',
      emergencyContactRelation: client?.emergencyContactRelation || '',
      medicalConditions: client?.medicalConditions || '',
      allergies: client?.allergies || '',
      medications: client?.medications || '',
      fitnessGoals: client?.fitnessGoals || '',
      preferredTrainer: client?.preferredTrainer || '',
      membershipType: client?.membershipType || '',
      marketingOptIn: client?.marketingOptIn || false,
      waiverSigned: client?.waiverSigned || false
    });
    setErrors({});
    setIsEditing(false);
  };

  const canViewMedicalInfo = userRole === 'owner' || userRole === 'manager';
  const canEdit = userRole === 'owner' || userRole === 'manager' || userRole === 'staff';

  if (!client) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Icon name="User" size={48} className="mx-auto mb-3 text-muted-foreground" />
          <p className="text-muted-foreground">Select a client to view details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Image
              src={client?.avatar}
              alt={client?.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            {isEditing && (
              <Button
                variant="outline"
                size="icon"
                className="absolute -bottom-1 -right-1 w-6 h-6"
                iconName="Camera"
              />
            )}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">{client?.name}</h2>
            <p className="text-muted-foreground">Member since {new Date(client.joinDate)?.toLocaleDateString()}</p>
          </div>
        </div>
        
        {canEdit && (
          <div className="flex items-center space-x-2">
            {isEditing ? (
              <>
                <Button variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button variant="default" onClick={handleSave}>
                  Save Changes
                </Button>
              </>
            ) : (
              <Button
                variant="outline"
                iconName="Edit"
                iconPosition="left"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </Button>
            )}
          </div>
        )}
      </div>
      {/* Personal Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Personal Information</h3>
          
          <Input
            label="Full Name"
            type="text"
            value={formData?.name}
            onChange={(e) => handleInputChange('name', e?.target?.value)}
            error={errors?.name}
            disabled={!isEditing}
            required
          />
          
          <Input
            label="Email Address"
            type="email"
            value={formData?.email}
            onChange={(e) => handleInputChange('email', e?.target?.value)}
            error={errors?.email}
            disabled={!isEditing}
            required
          />
          
          <Input
            label="Phone Number"
            type="tel"
            value={formData?.phone}
            onChange={(e) => handleInputChange('phone', e?.target?.value)}
            error={errors?.phone}
            disabled={!isEditing}
            required
          />
          
          <Input
            label="Date of Birth"
            type="date"
            value={formData?.dateOfBirth}
            onChange={(e) => handleInputChange('dateOfBirth', e?.target?.value)}
            disabled={!isEditing}
          />
          
          <Input
            label="Address"
            type="text"
            value={formData?.address}
            onChange={(e) => handleInputChange('address', e?.target?.value)}
            disabled={!isEditing}
          />
          
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="City"
              type="text"
              value={formData?.city}
              onChange={(e) => handleInputChange('city', e?.target?.value)}
              disabled={!isEditing}
            />
            <Input
              label="State"
              type="text"
              value={formData?.state}
              onChange={(e) => handleInputChange('state', e?.target?.value)}
              disabled={!isEditing}
            />
          </div>
          
          <Input
            label="ZIP Code"
            type="text"
            value={formData?.zipCode}
            onChange={(e) => handleInputChange('zipCode', e?.target?.value)}
            disabled={!isEditing}
          />
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Emergency Contact</h3>
          
          <Input
            label="Emergency Contact Name"
            type="text"
            value={formData?.emergencyContactName}
            onChange={(e) => handleInputChange('emergencyContactName', e?.target?.value)}
            disabled={!isEditing}
          />
          
          <Input
            label="Emergency Contact Phone"
            type="tel"
            value={formData?.emergencyContactPhone}
            onChange={(e) => handleInputChange('emergencyContactPhone', e?.target?.value)}
            disabled={!isEditing}
          />
          
          <Input
            label="Relationship"
            type="text"
            value={formData?.emergencyContactRelation}
            onChange={(e) => handleInputChange('emergencyContactRelation', e?.target?.value)}
            disabled={!isEditing}
          />

          <h3 className="text-lg font-semibold text-foreground mt-6">Fitness Information</h3>
          
          <Input
            label="Fitness Goals"
            type="text"
            value={formData?.fitnessGoals}
            onChange={(e) => handleInputChange('fitnessGoals', e?.target?.value)}
            disabled={!isEditing}
            description="Weight loss, muscle gain, general fitness, etc."
          />
          
          <Input
            label="Preferred Trainer"
            type="text"
            value={formData?.preferredTrainer}
            onChange={(e) => handleInputChange('preferredTrainer', e?.target?.value)}
            disabled={!isEditing}
          />
          
          <Input
            label="Membership Type"
            type="text"
            value={formData?.membershipType}
            onChange={(e) => handleInputChange('membershipType', e?.target?.value)}
            disabled={!isEditing}
          />
        </div>
      </div>
      {/* Medical Information - Restricted Access */}
      {canViewMedicalInfo && (
        <div className="border-t border-border pt-6">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="Shield" size={20} className="text-warning" />
            <h3 className="text-lg font-semibold text-foreground">Medical Information</h3>
            <span className="text-xs bg-warning text-warning-foreground px-2 py-1 rounded-full">
              Restricted Access
            </span>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Medical Conditions
              </label>
              <textarea
                value={formData?.medicalConditions}
                onChange={(e) => handleInputChange('medicalConditions', e?.target?.value)}
                disabled={!isEditing}
                rows={3}
                className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
                placeholder="Any medical conditions..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Allergies
              </label>
              <textarea
                value={formData?.allergies}
                onChange={(e) => handleInputChange('allergies', e?.target?.value)}
                disabled={!isEditing}
                rows={3}
                className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
                placeholder="Any allergies..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Current Medications
              </label>
              <textarea
                value={formData?.medications}
                onChange={(e) => handleInputChange('medications', e?.target?.value)}
                disabled={!isEditing}
                rows={3}
                className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
                placeholder="Current medications..."
              />
            </div>
          </div>
        </div>
      )}
      {/* Preferences */}
      <div className="border-t border-border pt-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Preferences & Agreements</h3>
        
        <div className="space-y-3">
          <Checkbox
            label="Marketing Communications"
            description="Receive promotional emails and SMS messages"
            checked={formData?.marketingOptIn}
            onChange={(e) => handleInputChange('marketingOptIn', e?.target?.checked)}
            disabled={!isEditing}
          />
          
          <Checkbox
            label="Liability Waiver Signed"
            description="Member has signed the liability waiver"
            checked={formData?.waiverSigned}
            onChange={(e) => handleInputChange('waiverSigned', e?.target?.checked)}
            disabled={!isEditing}
          />
        </div>
      </div>
      {/* Last Updated */}
      <div className="border-t border-border pt-4">
        <p className="text-xs text-muted-foreground">
          Last updated: {new Date(client.lastUpdated)?.toLocaleString()} by {client?.lastUpdatedBy}
        </p>
      </div>
    </div>
  );
};

export default PersonalDetailsTab;