import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ClientList from './components/ClientList';
import PersonalDetailsTab from './components/PersonalDetailsTab';
import SubscriptionHistoryTab from './components/SubscriptionHistoryTab';
import PaymentRecordsTab from './components/PaymentRecordsTab';
import NotesTab from './components/NotesTab';
import ContactLogTab from './components/ContactLogTab';
import AddClientModal from './components/AddClientModal';

const ClientProfileManagement = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [activeTab, setActiveTab] = useState('personal');
  const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false);
  const [clients, setClients] = useState([]);
  const [userRole] = useState('manager'); // This would come from auth context

  // Mock client data
  const mockClients = [
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 123-4567",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      subscriptionStatus: "active",
      currentPlan: "Premium Monthly",
      nextBillingDate: "2024-09-15",
      monthlyRate: 100,
      autoRenew: true,
      joinDate: "2023-06-15",
      dateOfBirth: "1985-03-20",
      address: "123 Main Street",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      emergencyContactName: "Jane Smith",
      emergencyContactPhone: "+1 (555) 987-6543",
      emergencyContactRelation: "Spouse",
      medicalConditions: "None reported",
      allergies: "Peanuts",
      medications: "None",
      fitnessGoals: "Weight loss and muscle building",
      preferredTrainer: "Sarah Johnson",
      membershipType: "Premium",
      marketingOptIn: true,
      waiverSigned: true,
      lastUpdated: "2024-08-15T10:30:00",
      lastUpdatedBy: "John Manager",
      hasUnreadMessages: false
    },
    {
      id: 2,
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      phone: "+1 (555) 234-5678",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      subscriptionStatus: "pending",
      currentPlan: "Basic Monthly",
      nextBillingDate: "2024-09-20",
      monthlyRate: 50,
      autoRenew: false,
      joinDate: "2024-08-01",
      dateOfBirth: "1990-07-12",
      address: "456 Oak Avenue",
      city: "Los Angeles",
      state: "CA",
      zipCode: "90210",
      emergencyContactName: "Mike Johnson",
      emergencyContactPhone: "+1 (555) 876-5432",
      emergencyContactRelation: "Brother",
      medicalConditions: "Asthma",
      allergies: "None",
      medications: "Albuterol inhaler",
      fitnessGoals: "General fitness and cardio improvement",
      preferredTrainer: "Mike Wilson",
      membershipType: "Basic",
      marketingOptIn: false,
      waiverSigned: true,
      lastUpdated: "2024-08-10T14:15:00",
      lastUpdatedBy: "Front Desk Staff",
      hasUnreadMessages: true
    },
    {
      id: 3,
      name: "Mike Wilson",
      email: "mike.wilson@email.com",
      phone: "+1 (555) 345-6789",
      avatar: "https://randomuser.me/api/portraits/men/56.jpg",
      subscriptionStatus: "expired",
      currentPlan: null,
      nextBillingDate: null,
      monthlyRate: 0,
      autoRenew: false,
      joinDate: "2022-12-10",
      dateOfBirth: "1978-11-05",
      address: "789 Pine Street",
      city: "Chicago",
      state: "IL",
      zipCode: "60601",
      emergencyContactName: "Lisa Wilson",
      emergencyContactPhone: "+1 (555) 765-4321",
      emergencyContactRelation: "Wife",
      medicalConditions: "High blood pressure",
      allergies: "Shellfish",
      medications: "Lisinopril",
      fitnessGoals: "Maintain current fitness level",
      preferredTrainer: "Lisa Davis",
      membershipType: "Premium",
      marketingOptIn: true,
      waiverSigned: true,
      lastUpdated: "2024-07-20T11:00:00",
      lastUpdatedBy: "System",
      hasUnreadMessages: false
    },
    {
      id: 4,
      name: "Emily Davis",
      email: "emily.davis@email.com",
      phone: "+1 (555) 456-7890",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
      subscriptionStatus: "active",
      currentPlan: "VIP Annual",
      nextBillingDate: "2025-01-15",
      monthlyRate: 150,
      autoRenew: true,
      joinDate: "2024-01-15",
      dateOfBirth: "1992-04-18",
      address: "321 Elm Drive",
      city: "Miami",
      state: "FL",
      zipCode: "33101",
      emergencyContactName: "Robert Davis",
      emergencyContactPhone: "+1 (555) 654-3210",
      emergencyContactRelation: "Father",
      medicalConditions: "None",
      allergies: "Latex",
      medications: "Birth control",
      fitnessGoals: "Marathon training and endurance",
      preferredTrainer: "Alex Thompson",
      membershipType: "VIP",
      marketingOptIn: true,
      waiverSigned: true,
      lastUpdated: "2024-08-12T16:45:00",
      lastUpdatedBy: "Emily Davis",
      hasUnreadMessages: true
    },
    {
      id: 5,
      name: "David Brown",
      email: "david.brown@email.com",
      phone: "+1 (555) 567-8901",
      avatar: "https://randomuser.me/api/portraits/men/72.jpg",
      subscriptionStatus: "suspended",
      currentPlan: "Premium Monthly",
      nextBillingDate: null,
      monthlyRate: 100,
      autoRenew: false,
      joinDate: "2023-09-20",
      dateOfBirth: "1988-09-30",
      address: "654 Maple Lane",
      city: "Seattle",
      state: "WA",
      zipCode: "98101",
      emergencyContactName: "Anna Brown",
      emergencyContactPhone: "+1 (555) 543-2109",
      emergencyContactRelation: "Sister",
      medicalConditions: "Diabetes Type 2",
      allergies: "None",
      medications: "Metformin",
      fitnessGoals: "Weight management and blood sugar control",
      preferredTrainer: "Sarah Johnson",
      membershipType: "Premium",
      marketingOptIn: false,
      waiverSigned: true,
      lastUpdated: "2024-08-01T09:20:00",
      lastUpdatedBy: "System",
      hasUnreadMessages: false
    }
  ];

  useEffect(() => {
    setClients(mockClients);
    setSelectedClient(mockClients?.[0]); // Select first client by default
  }, []);

  const tabs = [
    { id: 'personal', label: 'Personal Details', icon: 'User' },
    { id: 'subscription', label: 'Subscription History', icon: 'CreditCard' },
    { id: 'payments', label: 'Payment Records', icon: 'DollarSign' },
    { id: 'notes', label: 'Notes', icon: 'FileText' },
    { id: 'contact', label: 'Contact Log', icon: 'MessageCircle' }
  ];

  const handleClientSelect = (client) => {
    setSelectedClient(client);
    setActiveTab('personal'); // Reset to first tab when selecting new client
  };

  const handleAddClient = () => {
    setIsAddClientModalOpen(true);
  };

  const handleSaveClient = (newClient) => {
    setClients(prev => [...prev, newClient]);
    setSelectedClient(newClient);
    setActiveTab('personal');
  };

  const handleSavePersonalDetails = (updatedData) => {
    const updatedClient = {
      ...selectedClient,
      ...updatedData,
      lastUpdated: new Date()?.toISOString(),
      lastUpdatedBy: 'Current User'
    };
    
    setClients(prev => prev?.map(client => 
      client?.id === selectedClient?.id ? updatedClient : client
    ));
    setSelectedClient(updatedClient);
  };

  const handleAddSubscription = () => {
    console.log('Add subscription for client:', selectedClient?.name);
    // This would open a subscription modal or navigate to subscription management
  };

  const handleAddPayment = () => {
    console.log('Add payment for client:', selectedClient?.name);
    // This would open a payment modal
  };

  const handleAddNote = (note) => {
    console.log('Add note for client:', selectedClient?.name, note);
    // This would save the note to the backend
  };

  const handleAddContact = (contact) => {
    console.log('Add contact for client:', selectedClient?.name, contact);
    // This would save the contact log entry
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal':
        return (
          <PersonalDetailsTab
            client={selectedClient}
            onSave={handleSavePersonalDetails}
            userRole={userRole}
          />
        );
      case 'subscription':
        return (
          <SubscriptionHistoryTab
            client={selectedClient}
            onAddSubscription={handleAddSubscription}
          />
        );
      case 'payments':
        return (
          <PaymentRecordsTab
            client={selectedClient}
            onAddPayment={handleAddPayment}
          />
        );
      case 'notes':
        return (
          <NotesTab
            client={selectedClient}
            userRole={userRole}
            onAddNote={handleAddNote}
          />
        );
      case 'contact':
        return (
          <ContactLogTab
            client={selectedClient}
            onAddContact={handleAddContact}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        isMenuOpen={isSidebarOpen}
      />
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      <main className={`pt-16 transition-smooth ${
        isSidebarCollapsed ? 'lg:pl-16' : 'lg:pl-72'
      }`}>
        <div className="h-[calc(100vh-4rem)] flex">
          {/* Client List Sidebar */}
          <div className="w-80 border-r border-border bg-card hidden lg:block">
            <ClientList
              clients={clients}
              selectedClient={selectedClient}
              onClientSelect={handleClientSelect}
              onAddClient={handleAddClient}
            />
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col">
            {/* Mobile Client Selector */}
            <div className="lg:hidden p-4 border-b border-border bg-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {selectedClient && (
                    <>
                      <img
                        src={selectedClient?.avatar}
                        alt={selectedClient?.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-medium text-foreground">{selectedClient?.name}</h3>
                        <p className="text-xs text-muted-foreground">{selectedClient?.email}</p>
                      </div>
                    </>
                  )}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Users"
                  onClick={() => setIsSidebarOpen(true)}
                >
                  Select Client
                </Button>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="border-b border-border bg-card">
              <div className="flex overflow-x-auto">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-hover ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </main>
      {/* Add Client Modal */}
      <AddClientModal
        isOpen={isAddClientModalOpen}
        onClose={() => setIsAddClientModalOpen(false)}
        onSave={handleSaveClient}
      />
      {/* Mobile Client List Overlay */}
      {isSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-200">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
          <div className="absolute left-0 top-16 bottom-0 w-80 animate-slide-in">
            <ClientList
              clients={clients}
              selectedClient={selectedClient}
              onClientSelect={(client) => {
                handleClientSelect(client);
                setIsSidebarOpen(false);
              }}
              onAddClient={() => {
                handleAddClient();
                setIsSidebarOpen(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientProfileManagement;