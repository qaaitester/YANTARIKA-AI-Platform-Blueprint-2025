import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiHome, FiZap, FiBook, FiMessageSquare, FiKey, FiCpu } = FiIcons;

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: FiHome },
  { name: 'AI Playground', href: '/playground', icon: FiZap },
  { name: 'Knowledge Base', href: '/knowledge', icon: FiBook },
  { name: 'YANTARIKA Chat', href: '/chat', icon: FiMessageSquare },
  { name: 'API Keys', href: '/api-keys', icon: FiKey },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200">
      <div className="p-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <SafeIcon icon={FiCpu} className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">YANTARIKA</h1>
            <p className="text-sm text-gray-500">AI Testing Platform</p>
          </div>
        </div>
      </div>

      <nav className="px-4 space-y-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href || 
                          (item.href === '/playground' && location.pathname.startsWith('/playground'));
          
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={`relative flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-500'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-blue-50 rounded-lg"
                  initial={false}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <SafeIcon icon={item.icon} className={`w-5 h-5 mr-3 relative z-10 ${
                isActive ? 'text-blue-600' : 'text-gray-400'
              }`} />
              <span className="relative z-10">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="absolute bottom-6 left-4 right-4">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-4 text-white">
          <h3 className="font-semibold mb-2">Upgrade to Pro</h3>
          <p className="text-sm text-blue-100 mb-3">Unlock unlimited AI tools and advanced features</p>
          <button className="w-full bg-white/20 hover:bg-white/30 text-white text-sm font-medium py-2 px-4 rounded-md transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;