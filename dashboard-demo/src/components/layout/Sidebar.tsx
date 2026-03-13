import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Megaphone,
  BarChart3,
  Image,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  LogOut,
  HelpCircle,
  Crosshair,
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { path: '/campaigns', label: 'Campaigns', icon: <Megaphone size={18} /> },
  { path: '/analytics', label: 'Analytics', icon: <BarChart3 size={18} /> },
  { path: '/materials', label: 'Materials', icon: <Image size={18} /> },
  { path: '/radar', label: 'Radar', icon: <Crosshair size={18} /> },
  { path: '/settings', label: 'Settings', icon: <Settings size={18} /> },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const location = useLocation();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen bg-white border-r border-[#E8E8E8] flex flex-col z-30',
        'transition-all duration-200 ease-in-out',
      )}
      style={{ width: collapsed ? 64 : 240 }}
    >
      {/* Logo */}
      <div
        className={cn(
          'flex items-center h-[60px] px-4 border-b border-[#F0F0F0] flex-shrink-0',
          collapsed ? 'justify-center' : 'gap-2.5',
        )}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: 'var(--color-primary)' }}
        >
          <Zap size={16} className="text-white" fill="white" />
        </div>
        {!collapsed && (
          <span className="text-base font-bold text-[#262626] tracking-tight">Atria</span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 px-2 overflow-y-auto">
        {!collapsed && (
          <p className="text-[10px] font-semibold text-[#BFBFBF] uppercase tracking-widest px-2 mb-2">
            Main Menu
          </p>
        )}
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    'flex items-center rounded-lg transition-all duration-150',
                    'text-sm font-medium',
                    collapsed ? 'justify-center w-10 h-10 mx-auto' : 'gap-3 px-3 py-2.5',
                    isActive
                      ? 'text-white'
                      : 'text-[#595959] hover:bg-[#F5F5F5] hover:text-[#262626]',
                  )}
                  style={
                    isActive
                      ? { backgroundColor: 'var(--color-primary)' }
                      : {}
                  }
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  {!collapsed && <span>{item.label}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* Divider */}
        {!collapsed && (
          <div className="mt-6 mb-2">
            <div className="border-t border-[#F0F0F0]" />
            <p className="text-[10px] font-semibold text-[#BFBFBF] uppercase tracking-widest px-2 mt-3">
              Support
            </p>
          </div>
        )}
        {collapsed && <div className="my-3 border-t border-[#F0F0F0]" />}

        <ul className="space-y-0.5 mt-1">
          <li>
            <button
              className={cn(
                'flex items-center rounded-lg transition-all duration-150 w-full',
                'text-sm font-medium text-[#595959] hover:bg-[#F5F5F5] hover:text-[#262626]',
                collapsed ? 'justify-center w-10 h-10 mx-auto' : 'gap-3 px-3 py-2.5',
              )}
              title={collapsed ? 'Help & Support' : undefined}
            >
              <HelpCircle size={18} className="flex-shrink-0" />
              {!collapsed && 'Help & Support'}
            </button>
          </li>
        </ul>
      </nav>

      {/* User Profile */}
      <div className="border-t border-[#F0F0F0] p-3 flex-shrink-0">
        <div
          className={cn(
            'flex items-center rounded-lg p-2 hover:bg-[#F5F5F5] transition-colors duration-150 cursor-pointer',
            collapsed ? 'justify-center' : 'gap-2.5',
          )}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
            JD
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-[#262626] truncate">Jane Doe</p>
              <p className="text-[11px] text-[#8C8C8C] truncate">jane@atria.io</p>
            </div>
          )}
          {!collapsed && (
            <button
              className="p-1 text-[#8C8C8C] hover:text-[#FF4D4F] transition-colors duration-150 rounded"
              aria-label="Log out"
            >
              <LogOut size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={onToggle}
        className={cn(
          'absolute -right-3 top-[72px] w-6 h-6 bg-white border border-[#E8E8E8] rounded-full',
          'flex items-center justify-center shadow-sm',
          'text-[#8C8C8C] hover:text-[#FF6B2B] hover:border-[#FF6B2B]',
          'transition-all duration-150 cursor-pointer z-40',
        )}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
};
