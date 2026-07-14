
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UserProfile } from '../types';

interface SidebarProps {
  user: UserProfile;
}

const Sidebar: React.FC<SidebarProps> = ({ user }) => {
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
    { label: 'Journal', icon: 'book_2', path: '/journal' },
    { label: 'Food Log', icon: 'restaurant', path: '/food-log' },
    { label: 'Insights', icon: 'monitoring', path: '/analysis' },
    { label: 'Micro-Programs', icon: 'bolt', path: '/programs' },
    { label: 'Settings', icon: 'settings', path: '/settings' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="hidden lg:flex flex-col w-72 border-r border-gray-200 dark:border-gray-800 bg-surface-light dark:bg-surface-dark p-6 shrink-0 transition-colors">
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-primary/20 p-2 rounded-lg">
          <span className="material-symbols-outlined text-primary text-3xl">spa</span>
        </div>
        <h1 class="text-xl font-bold tracking-tight">DoshaLife</h1>
      </div>

      <nav className="flex flex-col gap-2 flex-1">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              isActive(item.path)
                ? 'bg-primary text-background-dark shadow-sm'
                : 'text-text-muted hover:bg-gray-100 dark:hover:bg-white/5'
            }`}
          >
            <span className={`material-symbols-outlined ${isActive(item.path) ? 'filled' : ''}`}>
              {item.icon}
            </span>
            <span className="font-semibold">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-full bg-cover bg-center border-2 border-primary/20"
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAlqxw94B_MFW956pUgZSiSn9Va80wTCN6X71l5XFVb71WjBk-gtthjaVQThvE8yhjzBeV_A-cE6wNWpOOv7X78M2yjy_rEJbp7Eus-y-TdwUkRB_OVaHt85DXVB3n2HQ0P2AuuOx2Ppn6SzPThu8bAUyFXr6-WJLcLA02kaGezTMtNL6oHI8UzUhhfUspKKmAGfIj7kjtTjP5a8twn3QDh60hfwa1JIP-CgiODsJTWDzYgl3ePE8ZBoQjAydPz2k8rMYUv52ZNrmXj')` }}
          />
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-semibold truncate">{user.name}</span>
            <span className="text-xs text-text-muted truncate">
              {user.constitution?.dominant} Type
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
