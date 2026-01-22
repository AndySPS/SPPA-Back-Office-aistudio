import React from 'react';
import { Icons } from './Icons';

interface SidebarProps {
  isOpen: boolean;
  onNavigate: (view: 'dashboard' | 'user-management' | 'invite-user' | 'ai-agents' | 'policies') => void;
  currentView: 'dashboard' | 'user-management' | 'ai-agents' | 'policies' | 'settings' | 'profile' | 'edit-profile';
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onNavigate, currentView }) => {
  return (
    <aside className={`w-64 bg-[var(--color-bg-surface)] border-r border-[var(--color-border-default)] flex-shrink-0 h-screen sticky top-0 overflow-y-auto ${isOpen ? 'block' : 'hidden'}`}>
      <div className="p-[var(--space-lg)] flex items-center justify-start">
        <img 
          src="https://sevenpeakssoftware.com/hubfs/Seven%20Peaks%20Assets/Brand/Seven%20Peaks%20Logo%202.svg" 
          alt="Seven Peaks Software" 
          className="h-12 w-auto"
        />
      </div>

      <ul className="menu w-full px-[var(--space-sm)] text-[var(--color-text-secondary)] font-medium">
        <li>
          <a 
            onClick={() => onNavigate('dashboard')}
            className={`${currentView === 'dashboard' ? 'active:bg-[var(--color-brand-subtle)] active:text-[var(--color-brand-primary)] bg-[var(--color-brand-subtle)] text-[var(--color-brand-primary)]' : 'hover:bg-[var(--color-bg-surface-hover)]'} mb-[var(--space-xs)]`}
          >
            <Icons.Dashboard className="w-4 h-4" />
            Dashboard
          </a>
        </li>
        <li>
          <details open>
            <summary className="hover:bg-[var(--color-bg-surface-hover)]">
              <Icons.Users className="w-4 h-4" />
              User Management
            </summary>
            <ul>
              <li>
                <a 
                  onClick={() => onNavigate('user-management')}
                  className={`${currentView === 'user-management' ? 'active:bg-[var(--color-brand-subtle)] active:text-[var(--color-brand-primary)] bg-[var(--color-brand-subtle)] text-[var(--color-brand-primary)]' : 'hover:bg-[var(--color-bg-surface-hover)]'}`}
                >
                  User Management
                </a>
              </li>
              <li>
                <a 
                  onClick={() => onNavigate('invite-user')}
                  className="hover:bg-[var(--color-bg-surface-hover)]"
                >
                  Invite user
                </a>
              </li>
            </ul>
          </details>
        </li>
        <li>
          <details open>
            <summary className="hover:bg-[var(--color-bg-surface-hover)]">
              <Icons.Database className="w-4 h-4" />
              Snowflake
            </summary>
            <ul>
                <li>
                  <a 
                    onClick={() => onNavigate('ai-agents')}
                    className={`${currentView === 'ai-agents' ? 'active:bg-[var(--color-brand-subtle)] active:text-[var(--color-brand-primary)] bg-[var(--color-brand-subtle)] text-[var(--color-brand-primary)]' : 'hover:bg-[var(--color-bg-surface-hover)]'}`}
                  >
                    Chat with AI assistants
                  </a>
                </li>
                <li>
                  <a className="hover:bg-[var(--color-bg-surface-hover)]">
                    Choose a Snowflake role
                  </a>
                </li>
            </ul>
          </details>
        </li>
        <li>
          <details open>
            <summary className="hover:bg-[var(--color-bg-surface-hover)]">
              <Icons.Help className="w-4 h-4" />
              Policies
            </summary>
            <ul>
              <li>
                <a 
                  onClick={() => onNavigate('policies')}
                  className={`${currentView === 'policies' ? 'active:bg-[var(--color-brand-subtle)] active:text-[var(--color-brand-primary)] bg-[var(--color-brand-subtle)] text-[var(--color-brand-primary)]' : 'hover:bg-[var(--color-bg-surface-hover)]'}`}
                >
                  View Policies
                </a>
              </li>
            </ul>
          </details>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;