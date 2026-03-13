import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  Settings,
  LogOut,
  User,
  X,
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface HeaderProps {
  sidebarCollapsed: boolean;
}

const routeLabels: Record<string, string[]> = {
  '/dashboard': ['Dashboard'],
  '/campaigns': ['Campaigns'],
  '/analytics': ['Analytics'],
  '/materials': ['Materials', 'Creative Library'],
  '/settings': ['Settings'],
  '/radar': ['Analytics', 'Radar'],
};

const notifications = [
  { id: 1, title: 'Campaign "Spring Sale" hit daily budget', time: '2m ago', unread: true },
  { id: 2, title: 'New AI insight available for your campaigns', time: '18m ago', unread: true },
  { id: 3, title: 'Retargeting campaign exceeding ROAS target', time: '1h ago', unread: false },
  { id: 4, title: 'Weekly performance report is ready', time: '3h ago', unread: false },
];

export const Header: React.FC<HeaderProps> = ({ sidebarCollapsed }) => {
  const location = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const breadcrumbs = routeLabels[location.pathname] ?? [];
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header
      className="fixed top-0 right-0 h-[60px] bg-white border-b border-[#E8E8E8] z-20 flex items-center px-5 gap-4"
      style={{
        left: sidebarCollapsed ? 64 : 240,
        transition: 'left 200ms ease-in-out',
      }}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 flex-1 min-w-0">
        {breadcrumbs.map((crumb, i) => (
          <React.Fragment key={crumb}>
            {i > 0 && <ChevronRight size={14} className="text-[#BFBFBF] flex-shrink-0" />}
            <span
              className={cn(
                'text-sm font-medium truncate',
                i === breadcrumbs.length - 1 ? 'text-[#262626]' : 'text-[#8C8C8C]',
              )}
            >
              {crumb}
            </span>
          </React.Fragment>
        ))}
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 h-8 px-3 bg-[#F5F5F5] border border-transparent rounded-lg w-56 hover:border-[#D9D9D9] transition-all duration-150 group">
        <Search size={14} className="text-[#8C8C8C] flex-shrink-0" />
        <input
          type="text"
          placeholder="Search..."
          className="flex-1 bg-transparent text-sm outline-none text-[#262626] placeholder:text-[#BFBFBF]"
        />
        <kbd className="text-[10px] text-[#BFBFBF] bg-white border border-[#E8E8E8] rounded px-1 py-0.5 hidden group-focus-within:hidden">
          ⌘K
        </kbd>
      </div>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => { setNotifOpen((o) => !o); setUserMenuOpen(false); }}
          className="relative w-8 h-8 flex items-center justify-center rounded-lg text-[#595959] hover:bg-[#F5F5F5] hover:text-[#262626] transition-all duration-150"
          aria-label="Notifications"
        >
          <Bell size={17} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-[#FF4D4F] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        {notifOpen && (
          <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-[#E8E8E8] rounded-xl shadow-xl z-50 fade-in overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#F0F0F0]">
              <span className="text-sm font-semibold text-[#262626]">Notifications</span>
              <div className="flex items-center gap-2">
                <button className="text-xs text-[#FF6B2B] hover:text-[#FF8044]">Mark all read</button>
                <button onClick={() => setNotifOpen(false)} className="text-[#8C8C8C] hover:text-[#262626]">
                  <X size={14} />
                </button>
              </div>
            </div>
            <div className="divide-y divide-[#F5F5F5] max-h-72 overflow-y-auto">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={cn(
                    'flex items-start gap-3 px-4 py-3 cursor-pointer hover:bg-[#FAFAFA] transition-colors duration-100',
                    n.unread && 'bg-[#FFF8F5]',
                  )}
                >
                  {n.unread && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B2B] flex-shrink-0 mt-1.5" />
                  )}
                  {!n.unread && <span className="w-1.5 h-1.5 flex-shrink-0 mt-1.5" />}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#262626] leading-snug">{n.title}</p>
                    <p className="text-[11px] text-[#8C8C8C] mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 py-2.5 border-t border-[#F0F0F0] text-center">
              <button className="text-xs text-[#FF6B2B] hover:text-[#FF8044]">View all notifications</button>
            </div>
          </div>
        )}
      </div>

      {/* User Menu */}
      <div className="relative">
        <button
          onClick={() => { setUserMenuOpen((o) => !o); setNotifOpen(false); }}
          className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-[#F5F5F5] transition-all duration-150"
          aria-label="User menu"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            JD
          </div>
          <span className="hidden sm:block text-sm font-medium text-[#262626]">Jane Doe</span>
          <ChevronDown
            size={14}
            className={cn('text-[#8C8C8C] transition-transform duration-150', userMenuOpen && 'rotate-180')}
          />
        </button>

        {userMenuOpen && (
          <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-[#E8E8E8] rounded-xl shadow-xl z-50 fade-in py-1">
            <div className="px-3 py-2.5 border-b border-[#F5F5F5]">
              <p className="text-xs font-semibold text-[#262626]">Jane Doe</p>
              <p className="text-[11px] text-[#8C8C8C]">jane@atria.io</p>
            </div>
            {[
              { icon: <User size={14} />, label: 'Profile' },
              { icon: <Settings size={14} />, label: 'Settings' },
            ].map((item) => (
              <button
                key={item.label}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-[#595959] hover:bg-[#F5F5F5] hover:text-[#262626] transition-colors duration-100"
                onClick={() => setUserMenuOpen(false)}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
            <div className="border-t border-[#F5F5F5] mt-1 pt-1">
              <button className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-[#FF4D4F] hover:bg-[#FFF1F0] transition-colors duration-100">
                <LogOut size={14} />
                Log out
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
