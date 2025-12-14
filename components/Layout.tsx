import React, { useState } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { Menu, X, UserCircle, ChevronLeft, ShieldCheck, Users } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { signOut } from '../services/auth';
import { toast } from 'react-toastify';
import DatabaseDebug from './DatabaseDebug';

interface LayoutProps {
  children: React.ReactNode;
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const location = ReactRouterDOM.useLocation();
  const isAuthPage = location.pathname === '/signin';

  // Navigation links
  const navLinks = [
    { path: '/', label: 'Home', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg> },
    { path: '/create-trip', label: 'Create Trip', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg> },
    { path: '/my-trips', label: 'My Trips', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg> },
    { path: '/destination', label: 'Explore', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg> },
    { path: '/community', label: 'Community', icon: <Users size={18} /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleSignOut = async () => {
    try {
      await signOut();
      logout();
      toast.success('You have been signed out successfully!');
    } catch (error) {
      console.error('Sign out error:', error);
      toast.error('Failed to sign out. Please try again.');
    }
  };

  if (isAuthPage) return null; // Fully hide layout navbar on Sign In page for a clean look

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <ReactRouterDOM.Link to="/" className="flex items-center gap-3">
              <span className="flex-shrink-0 inline-block w-24 h-20 flex items-center justify-center">
                <img src="/travelease logo.png" alt="TravelEase Logo" className="h-[130px] w-auto object-contain" />
              </span>
              <span className="font-bold text-xl text-gray-900 tracking-tight transition-transform duration-200 hover:scale-105">TravelEase</span>
            
            </ReactRouterDOM.Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {navLinks.map((link) => (
                <ReactRouterDOM.Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive(link.path)
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-emerald-500'
                  }`}
                >
                  {link.icon}
                  {link.label}
                </ReactRouterDOM.Link>
              ))}
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <button 
                onClick={handleSignOut}
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-all shadow-md shadow-emerald-200"
              >
                <UserCircle size={18} />
                <span>Sign Out</span>
              </button>
            ) : (
              <ReactRouterDOM.Link 
                to="/signin"
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-all shadow-md shadow-emerald-200"
              >
                <UserCircle size={18} />
                <span>Sign In</span>
              </ReactRouterDOM.Link>
            )}
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <ReactRouterDOM.Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-base font-medium whitespace-nowrap ${
                   isActive(link.path)
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-emerald-500'
                }`}
              >
                {link.icon}
                {link.label}
              </ReactRouterDOM.Link>
            ))}
            {currentUser ? (
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleSignOut();
                }}
                className="flex items-center gap-3 px-3 py-2 rounded-md text-base font-medium text-emerald-600 bg-emerald-50"
              >
                <UserCircle size={18} />
                Sign Out
              </button>
            ) : (
              <ReactRouterDOM.Link
                to="/signin"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-2 rounded-md text-base font-medium text-emerald-600 bg-emerald-50"
              >
                <UserCircle size={18} />
                Sign In
              </ReactRouterDOM.Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
    const location = ReactRouterDOM.useLocation();
    const isAuthPage = location.pathname === '/signin';
    if(isAuthPage) return null;

    return (
        <footer className="bg-gray-900 text-white py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
                <div className="flex items-center gap-3 mb-6">
                <img src="/travelease logo.png" alt="TravelEase Logo" className="h-20 w-auto object-contain bg-black/10 rounded-lg p-1 hover:scale-105 transition-transform duration-200" />
                <span className="font-bold text-2xl">TravelEase</span>
                </div>
                <p className="text-gray-400 text-sm">Travel Made Effortless. AI-powered itineraries, verified guides, and a community of explorers.</p>
            </div>
            <div>
                <h3 className="font-semibold mb-4">Company</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:scale-105 hover:text-emerald-400 cursor-pointer">About Us</li>
                <li className="hover:scale-105 hover:text-emerald-400 cursor-pointer">Careers</li>
                <li className="hover:scale-105 hover:text-emerald-400 cursor-pointer">Blog</li>
                <li className="hover:scale-105 hover:text-emerald-400 cursor-pointer">Partners</li>
                </ul>
            </div>
            <div>
                <h3 className="font-semibold mb-4">Support</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:scale-105 hover:text-emerald-400 cursor-pointer">Help Center</li>
                <li className="hover:scale-105 hover:text-emerald-400 cursor-pointer">Safety Information</li>
                <li className="hover:scale-105 hover:text-emerald-400 cursor-pointer">Cancellation Options</li>
                </ul>
            </div>
            <div>
                <h3 className="font-semibold mb-4">Legal</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:scale-105 hover:text-emerald-400 cursor-pointer">Privacy Policy</li>
                <li className="hover:scale-105 hover:text-emerald-400 cursor-pointer">Terms of Service</li>
                <li className="hover:scale-105 hover:text-emerald-400 cursor-pointer">Sitemap</li>
                </ul>
            </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} TravelEase Inc. All rights reserved.
            </div>
        </footer>
    );
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <DatabaseDebug />
    </div>
  );
};