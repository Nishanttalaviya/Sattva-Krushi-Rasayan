import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/learning-hub', label: 'Learning Hub' },
    { path: '/crop-advisories', label: 'Crop Advisories' },
    { path: '/success-stories', label: 'Success Stories' },
    { path: '/distributor', label: 'Become Distributor' },
    { path: '/philosophy', label: 'Philosophy' },
    { path: '/certifications', label: 'Certifications' },
    { path: '/faq', label: 'FAQ' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-green-700 to-green-600 text-white sticky top-0 z-50 shadow-lg pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="text-xl sm:text-2xl font-bold flex items-center space-x-2 hover:opacity-90 transition"
          >
            <span className="text-3xl">🌾</span>
            <span className="hidden sm:inline">Sattva Krushi</span>
            <span className="sm:hidden">SKR</span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex space-x-0.5">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition ${
                    isActive(link.path)
                      ? 'bg-green-500 text-white'
                      : 'hover:bg-green-500 text-white'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-md hover:bg-green-500 transition"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-green-600 border-t border-green-500">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-3 py-2 rounded-md text-base font-medium transition ${
                  isActive(link.path)
                    ? 'bg-green-500 text-white'
                    : 'text-white hover:bg-green-500'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
