import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import UserManagement from './components/UserManagement';
import EditUser from './components/EditUser';
import InviteUser from './components/InviteUser';
import AiAgents from './components/AiAgents';
import AiChat from './components/AiChat';
import Policies from './components/Policies';
import ViewPolicy from './components/ViewPolicy';
import Settings from './components/Settings';
import Profile from './components/Profile';
import EditProfile from './components/EditProfile';
import { UserManagementItem, PolicyItem } from './types';

const INITIAL_USERS: UserManagementItem[] = [
  { id: '1', name: 'Jostein Aksnes', email: 'jostein.aksnes@7peakssoftware.com', role: 'MANAGER', status: 'Active', createdOn: '1/20/2026, 8:52:00 PM' },
  { id: '2', name: 'Giorgio Desideri', email: 'giorgio@7peakssoftware.com', role: 'MANAGER', status: 'Active', createdOn: '1/19/2026, 12:25:26 PM' },
  { id: '3', name: 'Harsha Gowda', email: 'harsha@7peakssoftware.com', role: 'MANAGER', status: 'Active', createdOn: '1/19/2026, 9:21:11 AM' },
  { id: '4', name: 'Benjapol (Ben) Morya', email: 'Benjapol.Morya@7peakssoftware.com', role: 'MANAGER', status: 'Active', createdOn: '1/16/2026, 6:10:51 PM' },
  { id: '5', name: 'Andy Watts', email: 'andy@7peakssoftware.com', role: 'MANAGER', status: 'Active', createdOn: '1/16/2026, 1:30:58 PM' },
  { id: '6', name: 'Dinand Lybaert', email: 'dinand.lybaert@7peakssoftware.com', role: 'NO_ROLE', status: 'Active', createdOn: '1/16/2026, 1:30:10 PM' },
  { id: '7', name: 'Thanapol (Balloon)', email: 'thanapol.sopanhari@7peakssoftware.com', role: 'MANAGER', status: 'Active', createdOn: '1/15/2026, 1:08:35 PM' },
  { id: '8', name: 'Tanvi Lugani', email: 'tanvi.lugani@7peakssoftware.com', role: 'MANAGER', status: 'Active', createdOn: '1/15/2026, 11:38:00 AM' },
  { id: '9', name: 'Georgii Shestakov', email: 'georgii.shestakov@7peakssoftware.com', role: 'MANAGER', status: 'Active', createdOn: '1/14/2026, 4:05:34 PM' },
];

type ViewState = 'dashboard' | 'user-management' | 'edit-user' | 'invite-user' | 'ai-agents' | 'ai-chat' | 'policies' | 'view-policy' | 'settings' | 'profile' | 'edit-profile';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [users] = useState<UserManagementItem[]>(INITIAL_USERS);
  const [selectedUser, setSelectedUser] = useState<UserManagementItem | null>(null);
  const [selectedAgent, setSelectedAgent] = useState<string>('');
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyItem | null>(null);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleEditUser = (user: UserManagementItem) => {
    setSelectedUser(user);
    setCurrentView('edit-user');
  };

  const handleInviteUser = () => {
    setCurrentView('invite-user');
  };

  const handleBackToUserManagement = () => {
    setSelectedUser(null);
    setCurrentView('user-management');
  };

  const handleAgentSelect = (agentName: string) => {
    setSelectedAgent(agentName);
    setCurrentView('ai-chat');
  };

  const handleBackToAgents = () => {
    setSelectedAgent('');
    setCurrentView('ai-agents');
  };

  const handleViewPolicy = (policy: PolicyItem) => {
    setSelectedPolicy(policy);
    setCurrentView('view-policy');
  };

  const handleBackToPolicies = () => {
    setSelectedPolicy(null);
    setCurrentView('policies');
  };

  // Helper to sync sidebar active state with views
  const sidebarView = (currentView === 'edit-user' || currentView === 'invite-user') ? 'user-management' : (currentView === 'ai-agents' || currentView === 'ai-chat') ? 'ai-agents' : (currentView === 'policies' || currentView === 'view-policy') ? 'policies' : (currentView === 'profile' || currentView === 'edit-profile') ? 'profile' : currentView;

  return (
    <div className="flex min-h-screen font-sans bg-[var(--color-bg-canvas)] text-[var(--color-text-primary)]">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onNavigate={(view) => setCurrentView(view)}
        currentView={sidebarView}
      />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header 
          onToggleSidebar={toggleSidebar} 
          onNavigate={(view) => setCurrentView(view)}
        />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-[var(--space-lg)]">
          {currentView === 'dashboard' && <Dashboard />}
          {currentView === 'user-management' && (
            <UserManagement 
              users={users} 
              onEditUser={handleEditUser}
              onInviteUser={handleInviteUser}
            />
          )}
          {currentView === 'edit-user' && (
            <EditUser 
              user={selectedUser} 
              onBack={handleBackToUserManagement} 
            />
          )}
          {currentView === 'invite-user' && (
            <InviteUser 
              onBack={handleBackToUserManagement} 
            />
          )}
          {currentView === 'ai-agents' && (
            <AiAgents onAgentSelect={handleAgentSelect} />
          )}
          {currentView === 'ai-chat' && (
            <AiChat 
              agentName={selectedAgent} 
              onBack={handleBackToAgents} 
            />
          )}
          {currentView === 'policies' && (
            <Policies onViewPolicy={handleViewPolicy} />
          )}
          {currentView === 'view-policy' && (
            <ViewPolicy policy={selectedPolicy} onBack={handleBackToPolicies} />
          )}
          {currentView === 'settings' && (
            <Settings />
          )}
          {currentView === 'profile' && (
            <Profile onEdit={() => setCurrentView('edit-profile')} />
          )}
          {currentView === 'edit-profile' && (
            <EditProfile onBack={() => setCurrentView('profile')} />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;