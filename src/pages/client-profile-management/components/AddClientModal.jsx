import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const AddClientModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelation: '',
    membershipType: 'basic',
    fitnessGoals: '',
    medicalConditions: '',
    allergies: '',
    marketingOptIn: true,
    waiverSigned: false
  });

  const [errors, setErrors] = useState({});
  const [currentStep, setCurrentStep] = useState(1);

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

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      if (!formData?.name?.trim()) newErrors.name = 'Name is required';
      if (!formData?.email?.trim()) newErrors.email = 'Email is required';
      if (!formData?.phone?.trim()) newErrors.phone = 'Phone is required';
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (formData?.email && !emailRegex?.test(formData?.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }
    
    if (step === 3) {
      if (!formData?.waiverSigned) {
        newErrors.waiverSigned = 'Liability waiver must be signed';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSave = () => {
    if (validateStep(currentStep)) {
      const newClient = {
        ...formData,
        id: Date.now(),
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData?.name}`,
        joinDate: new Date()?.toISOString(),
        subscriptionStatus: 'pending',
        lastUpdated: new Date()?.toISOString(),
        lastUpdatedBy: 'Current User'
      };
      
      onSave(newClient);
      onClose();
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        emergencyContactName: '',
        emergencyContactPhone: '',
        emergencyContactRelation: '',
        membershipType: 'basic',
        fitnessGoals: '',
        medicalConditions: '',
        allergies: '',
        marketingOptIn: true,
        waiverSigned: false
      });
      setCurrentStep(1);
      setErrors({});
    }
  };

  const handleClose = () => {
    onClose();
    setCurrentStep(1);
    setErrors({});
  };

  if (!isOpen) return null;

  const steps = [
    { number: 1, title: 'Personal Info', icon: 'User' },
    { number: 2, title: 'Contact & Emergency', icon: 'Phone' },
    { number: 3, title: 'Membership & Preferences', icon: 'Settings' }
  ];

  return (
    <div className="fixed inset-0 z-1000 bg-black/50 backdrop-blur-sm">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-2xl bg-card border border-border rounded-lg shadow-modal animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div>
              <h2 className="text-xl font-bold text-foreground">Add New Client</h2>
              <p className="text-sm text-muted-foreground">Create a new client profile</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              iconName="X"
            />
          </div>

          {/* Progress Steps */}
          <div className="px-6 py-4 border-b border-border">
            <div className="flex items-center justify-between">
              {steps?.map((step, index) => (
                <React.Fragment key={step?.number}>
                  <div className="flex items-center space-x-2">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                      currentStep >= step?.number
                        ? 'bg-primary border-primary text-primary-foreground'
                        : 'border-border text-muted-foreground'
                    }`}>
                      {currentStep > step?.number ? (
                        <Icon name="Check" size={16} />
                      ) : (
                        <Icon name={step?.icon} size={16} />
                      )}
                    </div>
                    <div className="hidden sm:block">
                      <div className={`text-sm font-medium ${
                        currentStep >= step?.number ? 'text-foreground' : 'text-muted-foreground'
                      }`}>
                        {step?.title}
                      </div>
                    </div>
                  </div>
                  {index < steps?.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-4 ${
                      currentStep > step?.number ? 'bg-primary' : 'bg-border'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Form Content */}
          <div className="p-6 max-h-96 overflow-y-auto">
            {currentStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground mb-4">Personal Information</h3>
                
                <Input
                  label="Full Name"
                  type="text"
                  value={formData?.name}
                  onChange={(e) => handleInputChange('name', e?.target?.value)}
                  error={errors?.name}
                  required
                  placeholder="Enter full name"
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Email Address"
                    type="email"
                    value={formData?.email}
                    onChange={(e) => handleInputChange('email', e?.target?.value)}
                    error={errors?.email}
                    required
                    placeholder="email@example.com"
                  />
                  
                  <Input
                    label="Phone Number"
                    type="tel"
                    value={formData?.phone}
                    onChange={(e) => handleInputChange('phone', e?.target?.value)}
                    error={errors?.phone}
                    required
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                
                <Input
                  label="Date of Birth"
                  type="date"
                  value={formData?.dateOfBirth}
                  onChange={(e) => handleInputChange('dateOfBirth', e?.target?.value)}
                />
                
                <Input
                  label="Address"
                  type="text"
                  value={formData?.address}
                  onChange={(e) => handleInputChange('address', e?.target?.value)}
                  placeholder="Street address"
                />
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <Input
                    label="City"
                    type="text"
                    value={formData?.city}
                    onChange={(e) => handleInputChange('city', e?.target?.value)}
                    placeholder="City"
                  />
                  
                  <Input
                    label="State"
                    type="text"
                    value={formData?.state}
                    onChange={(e) => handleInputChange('state', e?.target?.value)}
                    placeholder="State"
                  />
                  
                  <Input
                    label="ZIP Code"
                    type="text"
                    value={formData?.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e?.target?.value)}
                    placeholder="12345"
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground mb-4">Emergency Contact</h3>
                
                <Input
                  label="Emergency Contact Name"
                  type="text"
                  value={formData?.emergencyContactName}
                  onChange={(e) => handleInputChange('emergencyContactName', e?.target?.value)}
                  placeholder="Contact person name"
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Emergency Contact Phone"
                    type="tel"
                    value={formData?.emergencyContactPhone}
                    onChange={(e) => handleInputChange('emergencyContactPhone', e?.target?.value)}
                    placeholder="+1 (555) 123-4567"
                  />
                  
                  <Input
                    label="Relationship"
                    type="text"
                    value={formData?.emergencyContactRelation}
                    onChange={(e) => handleInputChange('emergencyContactRelation', e?.target?.value)}
                    placeholder="Spouse, Parent, Friend, etc."
                  />
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-4 mt-6">Health Information</h3>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Medical Conditions
                  </label>
                  <textarea
                    value={formData?.medicalConditions}
                    onChange={(e) => handleInputChange('medicalConditions', e?.target?.value)}
                    rows={3}
                    className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Any medical conditions we should be aware of..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Allergies
                  </label>
                  <textarea
                    value={formData?.allergies}
                    onChange={(e) => handleInputChange('allergies', e?.target?.value)}
                    rows={3}
                    className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Any allergies..."
                  />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground mb-4">Membership & Preferences</h3>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Membership Type
                  </label>
                  <select
                    value={formData?.membershipType}
                    onChange={(e) => handleInputChange('membershipType', e?.target?.value)}
                    className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="basic">Basic ($50/month)</option>
                    <option value="premium">Premium ($100/month)</option>
                    <option value="vip">VIP ($150/month)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Fitness Goals
                  </label>
                  <textarea
                    value={formData?.fitnessGoals}
                    onChange={(e) => handleInputChange('fitnessGoals', e?.target?.value)}
                    rows={3}
                    className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Weight loss, muscle gain, general fitness, etc."
                  />
                </div>

                <div className="space-y-3 pt-4 border-t border-border">
                  <Checkbox
                    label="Marketing Communications"
                    description="Receive promotional emails and SMS messages"
                    checked={formData?.marketingOptIn}
                    onChange={(e) => handleInputChange('marketingOptIn', e?.target?.checked)}
                  />
                  
                  <Checkbox
                    label="Liability Waiver Signed"
                    description="I have read and signed the liability waiver (required)"
                    checked={formData?.waiverSigned}
                    onChange={(e) => handleInputChange('waiverSigned', e?.target?.checked)}
                    error={errors?.waiverSigned}
                    required
                  />
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-6 border-t border-border">
            <div className="text-sm text-muted-foreground">
              Step {currentStep} of {steps?.length}
            </div>
            
            <div className="flex items-center space-x-3">
              {currentStep > 1 && (
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  iconName="ChevronLeft"
                  iconPosition="left"
                >
                  Previous
                </Button>
              )}
              
              {currentStep < steps?.length ? (
                <Button
                  variant="default"
                  onClick={handleNext}
                  iconName="ChevronRight"
                  iconPosition="right"
                >
                  Next
                </Button>
              ) : (
                <Button
                  variant="default"
                  onClick={handleSave}
                  iconName="Check"
                  iconPosition="left"
                >
                  Create Client
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddClientModal;