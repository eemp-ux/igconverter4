import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calculator, BookOpen, DollarSign, MessageSquare } from 'lucide-react';

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <button
        onClick={toggleMenu}
        className="fixed top-3 right-3 z-50 bg-nova-blue rounded-lg p-2 shadow-md hover:bg-nova-blue/90 transition-all"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <X className="w-5 h-5 text-white" />
        ) : (
          <Menu className="w-5 h-5 text-white" />
        )}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={toggleMenu}>
          <nav className="fixed top-0 right-0 h-full w-64 bg-white p-4 shadow-2xl flex flex-col" onClick={(e) => e.stopPropagation()}>
            {/* Developer Watermark */}
            <div className="mb-4 mt-12">
              <div className="bg-nova-blueSoft rounded-lg px-3 py-1.5 text-center border border-nova-blue/20 inline-block">
                <span className="text-nova-blue font-semibold text-xs tracking-wide">
                  IGC | by EMP
                </span>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 space-y-2">
              <Link
                to="/"
                onClick={toggleMenu}
                className={`flex items-center gap-2.5 p-3 rounded-lg transition-all ${
                  isActive('/')
                    ? 'bg-nova-blue text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-nova-blue'
                }`}
              >
                <Calculator className="w-4 h-4" />
                <span className="font-medium text-sm">Converter</span>
              </Link>

              <Link
                to="/pricing"
                onClick={toggleMenu}
                className={`flex items-center gap-2.5 p-3 rounded-lg transition-all ${
                  isActive('/pricing')
                    ? 'bg-nova-blue text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-nova-blue'
                }`}
              >
                <DollarSign className="w-4 h-4" />
                <span className="font-medium text-sm">Pricing Converter</span>
              </Link>

              <Link
                to="/v1"
                onClick={toggleMenu}
                className={`flex items-center gap-2.5 p-3 rounded-lg transition-all ${
                  isActive('/v1')
                    ? 'bg-nova-blue text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-nova-blue'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span className="font-medium text-sm">Knowledge Center</span>
              </Link>

              <Link
                to="/feedback"
                onClick={toggleMenu}
                className={`flex items-center gap-2.5 p-3 rounded-lg transition-all ${
                  isActive('/feedback')
                    ? 'bg-nova-blue text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-nova-blue'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span className="font-medium text-sm">Feedback & Support</span>
              </Link>
            </div>

            {/* App Info */}
            <div className="mt-auto">
              <div className="bg-nova-greenSoft rounded-lg p-3 border border-nova-green/20">
                <p className="text-nova-grayDark text-xs">
                  Industrial Gas Converter
                </p>
                <p className="text-slate-400 text-[10px] mt-0.5">
                  Professional conversion tool
                </p>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
