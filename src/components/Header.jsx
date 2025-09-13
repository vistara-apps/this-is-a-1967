import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Cpu, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Header = ({ userRole, setUserRole }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/marketplace', label: 'Marketplace' },
    { path: '/models', label: 'Models' },
  ];

  return (
    <header className="bg-surface/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-text-primary">DecentraCompute</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'text-primary'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Role Switcher */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setUserRole('consumer')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors duration-200 ${
                  userRole === 'consumer'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Consumer
              </button>
              <button
                onClick={() => setUserRole('provider')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors duration-200 ${
                  userRole === 'provider'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Provider
              </button>
            </div>
            <ConnectButton />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-text-secondary hover:text-text-primary"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'bg-primary/10 text-primary'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            
            {/* Mobile Role Switcher */}
            <div className="mt-4 px-3">
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setUserRole('consumer')}
                  className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                    userRole === 'consumer'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-text-secondary'
                  }`}
                >
                  Consumer
                </button>
                <button
                  onClick={() => setUserRole('provider')}
                  className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                    userRole === 'provider'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-text-secondary'
                  }`}
                >
                  Provider
                </button>
              </div>
            </div>
            
            {/* Mobile Wallet Connect */}
            <div className="mt-4 px-3">
              <ConnectButton />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;