import { X } from 'lucide-react';
import { Link } from 'react-router-dom';

const MobileMenu = ({ isOpen, onClose }) => {
  const navItems = [
    { label: 'Overview', href: '/' },
    { label: 'Our Legacy', href: '/about' },
    { label: 'Strategic Pillars', href: '/services' },
    { label: 'Policy Insights', href: '/docs' },
    { label: 'Inquiries', href: '/contact' }
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className={`mobile-menu-backdrop ${isOpen ? 'active' : ''}`}
        onClick={onClose}
      />

      {/* Mobile Menu Overlay - Enhanced Glassmorphism */}
      <div className={`mobile-menu-overlay ${isOpen ? 'active' : ''}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-baseline gap-3">
              <span className="font-logo text-white text-3xl tracking-tighter">A</span>
              <span className="font-jakarta text-white text-xl font-light tracking-[0.15em]">LTURA</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Navigation Links - Enhanced Spacing */}
          <nav className="flex-1 p-6">
            <div className="space-y-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={onClose}
                  className="block text-2xl font-medium text-white hover:text-blue-400 transition-colors py-3 min-h-[48px] flex items-center font-jakarta"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-white/10">
            <div className="text-center">
              <p className="text-sm text-gray-400 font-body">
                © 2026 Altura Health Strategies Limited
              </p>
              <p className="text-xs text-gray-500 font-body mt-2">
                Advancing African Healthcare
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
