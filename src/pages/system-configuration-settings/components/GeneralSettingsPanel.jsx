import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Image from '../../../components/AppImage';

const GeneralSettingsPanel = ({ onSave }) => {
  const [settings, setSettings] = useState({
    gymName: "FitLife Gym & Wellness Center",
    address: "123 Fitness Street, Health City, HC 12345",
    phone: "+1 (555) 123-4567",
    email: "info@fitlifegym.com",
    website: "www.fitlifegym.com",
    timezone: "America/New_York",
    currency: "USD",
    dateFormat: "MM/DD/YYYY",
    timeFormat: "12",
    language: "en",
    logo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&crop=center",
    primaryColor: "#2563EB",
    secondaryColor: "#059669",
    businessHours: {
      monday: { open: "06:00", close: "22:00", closed: false },
      tuesday: { open: "06:00", close: "22:00", closed: false },
      wednesday: { open: "06:00", close: "22:00", closed: false },
      thursday: { open: "06:00", close: "22:00", closed: false },
      friday: { open: "06:00", close: "22:00", closed: false },
      saturday: { open: "08:00", close: "20:00", closed: false },
      sunday: { open: "08:00", close: "18:00", closed: false }
    }
  });

  const [isLoading, setIsLoading] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  const timezoneOptions = [
    { value: "America/New_York", label: "Eastern Time (ET)" },
    { value: "America/Chicago", label: "Central Time (CT)" },
    { value: "America/Denver", label: "Mountain Time (MT)" },
    { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
    { value: "UTC", label: "UTC" }
  ];

  const currencyOptions = [
    { value: "USD", label: "US Dollar ($)" },
    { value: "EUR", label: "Euro (€)" },
    { value: "GBP", label: "British Pound (£)" },
    { value: "CAD", label: "Canadian Dollar (C$)" }
  ];

  const languageOptions = [
    { value: "en", label: "English" },
    { value: "es", label: "Spanish" },
    { value: "fr", label: "French" },
    { value: "de", label: "German" }
  ];

  const handleInputChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleBusinessHoursChange = (day, field, value) => {
    setSettings(prev => ({
      ...prev,
      businessHours: {
        ...prev?.businessHours,
        [day]: {
          ...prev?.businessHours?.[day],
          [field]: value
        }
      }
    }));
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      onSave(settings);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogoUpload = (event) => {
    const file = event?.target?.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSettings(prev => ({
          ...prev,
          logo: e?.target?.result
        }));
      };
      reader?.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">General Settings</h3>
          <p className="text-sm text-muted-foreground">Configure basic gym information and system preferences</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={() => setPreviewMode(!previewMode)}
            iconName={previewMode ? "Edit" : "Eye"}
          >
            {previewMode ? "Edit" : "Preview"}
          </Button>
          <Button
            onClick={handleSave}
            loading={isLoading}
            iconName="Save"
          >
            Save Changes
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Basic Information */}
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-md font-medium text-foreground mb-4">Basic Information</h4>
            <div className="space-y-4">
              <Input
                label="Gym Name"
                type="text"
                value={settings?.gymName}
                onChange={(e) => handleInputChange('gymName', e?.target?.value)}
                placeholder="Enter gym name"
                required
              />

              <Input
                label="Address"
                type="text"
                value={settings?.address}
                onChange={(e) => handleInputChange('address', e?.target?.value)}
                placeholder="Enter complete address"
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Phone Number"
                  type="tel"
                  value={settings?.phone}
                  onChange={(e) => handleInputChange('phone', e?.target?.value)}
                  placeholder="+1 (555) 123-4567"
                  required
                />

                <Input
                  label="Email Address"
                  type="email"
                  value={settings?.email}
                  onChange={(e) => handleInputChange('email', e?.target?.value)}
                  placeholder="info@gym.com"
                  required
                />
              </div>

              <Input
                label="Website"
                type="url"
                value={settings?.website}
                onChange={(e) => handleInputChange('website', e?.target?.value)}
                placeholder="www.yourgym.com"
              />
            </div>
          </div>

          {/* System Preferences */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-md font-medium text-foreground mb-4">System Preferences</h4>
            <div className="space-y-4">
              <Select
                label="Timezone"
                options={timezoneOptions}
                value={settings?.timezone}
                onChange={(value) => handleInputChange('timezone', value)}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Currency"
                  options={currencyOptions}
                  value={settings?.currency}
                  onChange={(value) => handleInputChange('currency', value)}
                  required
                />

                <Select
                  label="Language"
                  options={languageOptions}
                  value={settings?.language}
                  onChange={(value) => handleInputChange('language', value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Date Format"
                  options={[
                    { value: "MM/DD/YYYY", label: "MM/DD/YYYY" },
                    { value: "DD/MM/YYYY", label: "DD/MM/YYYY" },
                    { value: "YYYY-MM-DD", label: "YYYY-MM-DD" }
                  ]}
                  value={settings?.dateFormat}
                  onChange={(value) => handleInputChange('dateFormat', value)}
                  required
                />

                <Select
                  label="Time Format"
                  options={[
                    { value: "12", label: "12 Hour (AM/PM)" },
                    { value: "24", label: "24 Hour" }
                  ]}
                  value={settings?.timeFormat}
                  onChange={(value) => handleInputChange('timeFormat', value)}
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Branding & Business Hours */}
        <div className="space-y-6">
          {/* Branding */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-md font-medium text-foreground mb-4">Branding</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Logo</label>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-muted border border-border rounded-lg overflow-hidden flex items-center justify-center">
                    {settings?.logo ? (
                      <Image
                        src={settings?.logo}
                        alt="Gym Logo"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Icon name="Image" size={24} className="text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                      id="logo-upload"
                    />
                    <Button
                      variant="outline"
                      onClick={() => document.getElementById('logo-upload')?.click()}
                      iconName="Upload"
                    >
                      Upload Logo
                    </Button>
                    <p className="text-xs text-muted-foreground mt-1">
                      Recommended: 200x200px, PNG or JPG
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Primary Color</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={settings?.primaryColor}
                      onChange={(e) => handleInputChange('primaryColor', e?.target?.value)}
                      className="w-10 h-10 border border-border rounded-md cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={settings?.primaryColor}
                      onChange={(e) => handleInputChange('primaryColor', e?.target?.value)}
                      placeholder="#2563EB"
                      className="flex-1"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Secondary Color</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={settings?.secondaryColor}
                      onChange={(e) => handleInputChange('secondaryColor', e?.target?.value)}
                      className="w-10 h-10 border border-border rounded-md cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={settings?.secondaryColor}
                      onChange={(e) => handleInputChange('secondaryColor', e?.target?.value)}
                      placeholder="#059669"
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-md font-medium text-foreground mb-4">Business Hours</h4>
            <div className="space-y-3">
              {Object.entries(settings?.businessHours)?.map(([day, hours]) => (
                <div key={day} className="flex items-center space-x-3">
                  <div className="w-20 text-sm font-medium text-foreground capitalize">
                    {day}
                  </div>
                  <div className="flex items-center space-x-2 flex-1">
                    <input
                      type="checkbox"
                      checked={!hours?.closed}
                      onChange={(e) => handleBusinessHoursChange(day, 'closed', !e?.target?.checked)}
                      className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                    />
                    {!hours?.closed ? (
                      <>
                        <input
                          type="time"
                          value={hours?.open}
                          onChange={(e) => handleBusinessHoursChange(day, 'open', e?.target?.value)}
                          className="px-2 py-1 text-sm border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                        <span className="text-muted-foreground">to</span>
                        <input
                          type="time"
                          value={hours?.close}
                          onChange={(e) => handleBusinessHoursChange(day, 'close', e?.target?.value)}
                          className="px-2 py-1 text-sm border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                      </>
                    ) : (
                      <span className="text-muted-foreground text-sm">Closed</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Preview Mode */}
      {previewMode && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h4 className="text-md font-medium text-foreground mb-4">Live Preview</h4>
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-4 mb-4">
              {settings?.logo && (
                <div className="w-12 h-12 rounded-lg overflow-hidden">
                  <Image
                    src={settings?.logo}
                    alt="Preview Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div>
                <h5 className="font-semibold" style={{ color: settings?.primaryColor }}>
                  {settings?.gymName}
                </h5>
                <p className="text-sm text-muted-foreground">{settings?.address}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Phone:</span> {settings?.phone}
              </div>
              <div>
                <span className="text-muted-foreground">Email:</span> {settings?.email}
              </div>
              <div>
                <span className="text-muted-foreground">Currency:</span> {settings?.currency}
              </div>
              <div>
                <span className="text-muted-foreground">Timezone:</span> {settings?.timezone}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GeneralSettingsPanel;