import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Camera, History, Settings, LogOut, ShieldCheck } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
    { label: 'New Scan', icon: <Camera size={20} />, path: '/new-scan' },
    { label: 'Scan History', icon: <History size={20} />, path: '/history' },
    { label: 'Settings', icon: <Settings size={20} />, path: '/settings' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-secondary-100 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-8 border-b border-secondary-100">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
          <ShieldCheck size={24} strokeWidth={2.5} />
        </div>
        <span className="text-xl font-bold text-secondary-900 tracking-tight">SkinSnap</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-700 font-medium'
                  : 'text-slate-600 hover:bg-secondary-50 hover:text-secondary-900'
              }`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-secondary-100">
        <NavLink
          to="/login"
          className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-red-50 hover:text-red-700 rounded-xl transition-colors"
        >
          <LogOut size={20} />
          <span>Log Out</span>
        </NavLink>
      </div>
    </aside>
  );
}
