import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import MobileMenu from './ui/MobileMenu';
import { Menu, Mail, MapPin, ChevronDown, ArrowRight } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const dropdownRef = useRef(null);

  const navItems = [
    { 
      label: 'Overview', 
      href: '/',
      submenu: [
        { label: 'Our Core Values', href: '/#our-core-values' },
        { label: 'Strategic Focus Areas', href: '/#strategic-focus-areas' },
        { label: 'Recent Events', href: '/#recent-events' }
      ]
    },
    { 
      label: 'About', 
      href: '/about',
      submenu: [
        { label: 'Dr. Oda Conny Mirimo', href: '/about#founder-profile' },
        { label: 'The Journey', href: '/about#the-journey' },
        { label: 'Our Values', href: '/about#our-values' }
      ]
    },
    { 
      label: 'Services', 
      href: '/services',
      submenu: [
        { label: 'Strategy & Policy', href: '/services#strategy-policy' },
        { label: 'Health Technology', href: '/services#health-technology' },
        { label: 'Medical Products & Technologies', href: '/services#medical-products' },
        { label: 'Capacity Building', href: '/services#capacity-building' }
      ]
    },
    { 
      label: 'Resources', 
      href: '/docs',
      submenu: [
        { label: 'Implementation Resources', href: '/docs#implementation-resources' },
        { label: 'Case Studies', href: '/docs#case-studies' },
        { label: 'Technical Support', href: '/docs#technical-support' }
      ]
    },
    { 
      label: 'Contact', 
      href: '/contact'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle dropdown item click
  const handleDropdownItemClick = (e) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    setOpenDropdown(null);
    navigate(href);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 font-sans">
      
      {/* TOP BAR */}
      <div className="bg-linear-to-r from-teal-900 via-cyan-900 to-teal-900 text-white py-2 px-4 relative z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs">
          <div className="flex items-center gap-6">
            <a href="mailto:alturahealth@outlook.com" className="flex items-center gap-2 hover:text-cyan-300 transition-colors duration-200">
              <Mail className="w-3 h-3" />
              <span className="hidden sm:inline">alturahealth@outlook.com</span>
            </a>
            <span className="flex items-center gap-2 text-cyan-100/80">
              <MapPin className="w-3 h-3" />
              <span className="hidden sm:inline">Nairobi, Kenya</span>
            </span>
          </div>
          <div className="text-cyan-200/60 text-[10px] uppercase tracking-widest hidden sm:block">
            Healthcare Strategy & Policy
          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-slate-950/95 backdrop-blur-md shadow-lg shadow-cyan-900/10' : 'bg-slate-950'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center justify-between h-20">
            
            {/* LOGO */}
            <Link to="/" className="flex items-center group mr-4">
              <img
                src={`${import.meta.env.BASE_URL}images/logo3.png`}
                alt="Altura Logo"
                className="w-48 h-48 object-contain filter brightness-110 contrast-110"
              />
            </Link>

            {/* DESKTOP NAV */}
            <div className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
              {navItems.map((item) => (
                <div 
                  key={item.href} 
                  className="relative group"
                  onMouseEnter={() => item.submenu && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={item.href}
                    className={`relative text-sm font-medium transition-colors duration-200 py-2 px-4 flex items-center gap-2 rounded-lg ${
                      location.pathname === item.href 
                        ? 'text-cyan-400 bg-slate-800/20' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/20'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.submenu && (
                      <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${
                        openDropdown === item.label ? 'rotate-180' : ''
                      }`} />
                    )}
                  </Link>

                  {/* FULL-WIDTH DROPDOWN MENU */}
                  {item.submenu && (
                    <div
                      className={`absolute left-1/2 transform -translate-x-1/2 mt-2 w-screen max-w-7xl bg-slate-900/98 backdrop-blur-xl border-b border-slate-700/40 shadow-2xl shadow-black/60 overflow-hidden transition-all duration-300 origin-top ${
                        openDropdown === item.label
                          ? 'opacity-100 visible scale-y-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 invisible scale-y-95 -translate-y-2 pointer-events-none'
                      }`}
                      style={{
                        transition: 'all 300ms cubic-bezier(0.16, 1, 0.3, 1)',
                        left: '50%'
                      }}
                    >
                      <div className="px-4 sm:px-6 py-8">
                        <div className="max-w-7xl mx-auto">
                          {/* Dropdown Header */}
                          <div className="mb-6 pb-4 border-b border-slate-700/30">
                            <div className="flex items-center gap-3">
                              {item.icon && <span className="text-2xl">{item.icon}</span>}
                              <h3 className="text-lg font-bold text-white">{item.label}</h3>
                            </div>
                          </div>

                          {/* Dropdown Items Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {item.submenu.map((subitem, index) => (
                              <a
                                key={subitem.label}
                                href={subitem.href}
                                onClick={handleDropdownItemClick}
                                onMouseEnter={() => setHoveredItem(index)}
                                onMouseLeave={() => setHoveredItem(null)}
                                className={`group block p-4 rounded-lg transition-all duration-200 relative ${
                                  hoveredItem === index 
                                    ? 'bg-slate-800/70' 
                                    : 'hover:bg-slate-800/40'
                                }`}
                              >
                                <div className="flex items-start gap-4">
                                  <span className="text-3xl transition-transform duration-200 group-hover:scale-110">
                                    {subitem.icon}
                                  </span>
                                  <div className="flex-1 min-w-0">
                                    <p className={`text-sm font-semibold transition-colors duration-200 mb-1 ${
                                      hoveredItem === index ? 'text-cyan-400' : 'text-slate-300 group-hover:text-white'
                                    }`}>
                                      {subitem.label}
                                    </p>
                                    <p className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors">
                                      Explore more
                                    </p>
                                  </div>
                                  <ArrowRight className={`w-4 h-4 flex-shrink-0 mt-1 transition-all duration-200 ${
                                    hoveredItem === index 
                                      ? 'text-cyan-400 translate-x-1 opacity-100' 
                                      : 'text-slate-600 -translate-x-1 opacity-0'
                                  }`} />
                                </div>
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA BUTTON */}
            <div className="hidden lg:block ml-4">
              <Link
                to="/contact"
                className="px-6 py-2.5 bg-linear-to-r from-teal-600 to-cyan-600 text-white text-sm font-semibold rounded-lg hover:from-teal-500 hover:to-cyan-500 transition-all duration-300 shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-105"
              >
                Get in Touch
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-slate-800/50 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors duration-200"
            >
              <Menu className="w-6 h-6" />
            </button>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-grow relative">
        <div className="fixed inset-0 bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 pointer-events-none" />
        <div className="relative z-10">
          <Outlet />
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-800 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-linear-to-br from-teal-500 to-cyan-600 rounded-lg flex items-center justify-center">
                  <img 
                    src={`${import.meta.env.BASE_URL}images/logo.png`} 
                    alt="" 
                    className="w-6 h-6 object-contain brightness-0 invert" 
                  />
                </div>
                <div>
                  <div className="text-xl font-bold text-white">ALTURA</div>
                  <div className="text-[10px] text-teal-400 uppercase tracking-wider">Health Strategies</div>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Advancing African healthcare through strategic policy implementation, technology integration, and clinical excellence.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal-500/10 border border-teal-500/20 rounded-full">
                <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse" />
                <span className="text-[10px] text-teal-400 font-mono uppercase tracking-wider">Reg: PVT-PQ1ALR62</span>
              </div>
            </div>

            {/* Strategic Pillars */}
            <div>
              <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-linear-to-r from-teal-500 to-transparent" />
                Strategic Pillars
              </h4>
              <ul className="space-y-3">
                {['Policy Formulation', 'Health Technology', 'Medical Supply Chain', 'Clinical Linkages'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-cyan-400 transition-colors" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-linear-to-r from-cyan-500 to-transparent" />
                Quick Links
              </h4>
              <ul className="space-y-3">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <Link 
                      to={item.href} 
                      className="text-slate-400 hover:text-white text-sm transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-white transition-colors" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-linear-to-r from-teal-500 to-cyan-500" />
                Contact
              </h4>
              <div className="space-y-4">
                <a href="mailto:alturahealth@outlook.com" className="flex items-start gap-3 text-slate-400 hover:text-cyan-400 transition-colors group">
                  <Mail className="w-4 h-4 mt-0.5 text-teal-500 group-hover:text-cyan-400" />
                  <span className="text-sm">alturahealth@outlook.com</span>
                </a>
                <div className="flex items-start gap-3 text-slate-400">
                  <MapPin className="w-4 h-4 mt-0.5 text-teal-500" />
                  <span className="text-sm">Nairobi, Kenya</span>
                </div>
                <div className="pt-4">
                  <Link 
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-medium text-teal-400 hover:text-cyan-400 transition-colors"
                  >
                    Send us a message
                    <span className="text-lg">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-xs">
              © 2026 Altura Health Strategies Limited. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Terms of Service</a>
              <a href="https://johnmamlin.github.io/" className="text-slate-600 hover:text-teal-400 text-xs transition-colors">
                Powered by Mamlin
              </a>
            </div>
          </div>
        </div>
      </footer>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </div>
  );
};

export default Layout;