import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { MessageSquare, Send, Smartphone, Shield, History, LogOut, Layers } from 'lucide-react';

const Sidebar: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  const navItems = [
    { to: '/numbers', icon: Smartphone, label: 'Номера' },
    { to: '/broadcast', icon: Send, label: 'Рассылка' },
    { to: '/proxies', icon: Shield, label: 'Прокси' },
    { to: '/clients', icon: MessageSquare, label: 'Клиенты' },
    { to: '/history', icon: History, label: 'История' },
  ];

  return (
    <div className="w-20 lg:w-64 bg-slate-900 text-white flex flex-col h-screen transition-all duration-300 shadow-xl fixed left-0 top-0 z-50">
      <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-800">
        <Layers className="w-8 h-8 text-emerald-500" />
        <span className="ml-3 text-xl font-bold hidden lg:block tracking-tight">WaFlow</span>
      </div>

      <nav className="flex-1 py-6 space-y-2 px-2 lg:px-4">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center px-2 lg:px-4 py-3 rounded-xl transition-colors group ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <item.icon className="w-6 h-6 shrink-0" />
            <span className="ml-3 font-medium hidden lg:block">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="flex items-center w-full px-2 lg:px-4 py-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors"
        >
          <LogOut className="w-6 h-6 shrink-0" />
          <span className="ml-3 font-medium hidden lg:block">Выйти</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;