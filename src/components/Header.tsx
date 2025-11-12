import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, LogIn, UserPlus } from 'lucide-react';

interface HeaderProps {
  showAuthButtons?: boolean;
}

const Header: React.FC<HeaderProps> = ({ showAuthButtons = true }) => {
  return (
    <header className="relative z-10 flex justify-between items-center p-8 bg-white border-b border-gray-100">
      <div className="flex flex-col items-start gap-2">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="relative">
            <Shield className="w-10 h-10 text-black group-hover:text-gray-600 transition-colors duration-300" />
          </div>
          <div className="logo-font text-3xl text-black group-hover:text-gray-600 transition-colors duration-300">
            TruthLens
          </div>
        </Link>
        {/* Back button for login/register pages, now below logo
        {window.location.pathname === '/login' || window.location.pathname === '/register' ? (
          <Link to="/" className="btn-secondary flex items-center gap-2 mt-2">
            <span className="text-xl">←</span>
            <span>Back</span>
          </Link>
        ) : null} */}
      </div>
      {showAuthButtons && (
        <div className="flex gap-4">
          <Link 
            to="/login" 
            className="flex items-center space-x-2 px-6 py-3 border-2 border-black rounded-lg text-black font-medium hover:bg-black hover:text-white transition-all duration-300 group"
          >
            <LogIn className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            <span>Login</span>
          </Link>
          <Link 
            to="/register"
            className="flex items-center space-x-2 px-6 py-3 bg-black rounded-lg text-white font-medium hover:bg-gray-800 transition-all duration-300 shadow-elegant group"
          >
            <UserPlus className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            <span>Sign Up</span>
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;