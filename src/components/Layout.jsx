import { Outlet, Link, useLocation } from 'react-router-dom';
import LightRays from './ui/LightRays';
import MobileMenu from './ui/MobileMenu';
import { Menu } from 'lucide-react';
import { useState, useEffect } from 'react';

const Layout = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { label: 'Overview', href: '/' },
    { label: 'Our Legacy', href: '/about' },
    { label: 'Strategic Pillars', href: '/services' },
    { label: 'Policy Insights', href: '/docs' },
    { label: 'Inquiries', href: '/contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen relative font-jakarta">
      {/* LightRays Background - Simplified */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        <LightRays
          raysOrigin="top-center"
          raysColor="#3b82f6"  // Blue only
          raysSpeed={0.5}
          lightSpread={0.3}
          rayLength={2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.05}
          distortion={0.02}
          pulsating={true}
          fadeDistance={1.0}
          saturation={1.0}
        />
      </div>

      {/* Premium Grain Texture Overlay - 0.04 opacity */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.04] z-[2]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3Cfilter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")`,
          mixBlendMode: 'multiply'
        }}>
      </div>

      {/* Professional Glass Navbar - Unified Brand Mark */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-[150] px-4 sm:px-8 py-3 
                bg-white/5 border border-white/10 backdrop-blur-md 
                rounded-full flex items-center gap-4 sm:gap-8 shadow-2xl transition-all duration-300 ${scrolled ? 'border-white/20' : 'border-white/10'
        }`}>
        {/* Unified ALTURA Wordmark */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className="font-jakarta text-white text-2xl sm:text-3xl font-extrabold tracking-tighter">
            ALTURA
          </span>
        </div>

        {/* Desktop Nav Links - Visible on Medium and Up */}
        <div className="hidden sm:flex gap-6 text-sm font-nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`relative transition-all duration-300 min-h-[48px] flex items-center ${location.pathname === item.href
                ? 'text-white'
                : 'text-gray-400 hover:text-white'
                }`}
            >
              {item.label}
              {location.pathname === item.href && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white rounded-full"></span>
              )}
              {/* Subtle white glow on hover */}
              <span className="absolute inset-0 rounded-lg opacity-0 hover:opacity-20 transition-opacity bg-white blur-sm"></span>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button - Only on Small Screens */}
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="sm:hidden p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors min-h-[48px] min-w-[48px] flex items-center justify-center"
        >
          <Menu className="w-5 h-5 text-white" />
        </button>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      {/* Main Content - THIS IS THE KEY FIX */}
      <main className="flex-grow pt-24 pb-8 relative z-30">
        <Outlet />
      </main>

      {/* MASSIVE INSTITUTIONAL FOOTER - The Anchor */}
      <footer className="relative z-[100] w-full bg-[#09090b] border-t border-white/5">
        {/* Grain Texture Background */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3Cfilter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")`,
            mixBlendMode: 'multiply'
          }}>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
          {/* 4-Column Architecture */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Column 1: Identity */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-jakarta text-white text-2xl font-extrabold tracking-tighter">
                  ALTURA
                </span>
              </div>
              <p className="text-gray-400 text-sm font-body leading-relaxed">
                Advancing African Healthcare
              </p>
              <p className="text-gray-500 text-xs font-body">
                Reg: PVT-PQ1ALR62
              </p>
            </div>

            {/* Column 2: Strategic Pillars */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Strategic Pillars</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Policy Formulation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Health Technology</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Supply Chain</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Linkages</a></li>
              </ul>
            </div>

            {/* Column 3: Quick Links */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-white text-sm transition-colors">Overview</Link></li>
                <li><Link to="/about" className="text-gray-400 hover:text-white text-sm transition-colors">Our Legacy</Link></li>
                <li><Link to="/docs" className="text-gray-400 hover:text-white text-sm transition-colors">Policy Insights</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-white text-sm transition-colors">Inquiries</Link></li>
              </ul>
            </div>

            {/* Column 4: Inquiries */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Inquiries</h3>
              <div className="space-y-2">
                <a href="mailto:alturahealth@outlook.com" className="text-gray-400 hover:text-white text-sm transition-colors block">
                  alturahealth@outlook.com
                </a>
                <p className="text-gray-400 text-sm">
                  Nairobi, Kenya
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 pt-8 pb-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-gray-500 text-sm font-body">
                &copy; 2026 Altura Health Strategies Limited
              </p>
              <a
                href="https://johnmamlin.github.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-400 transition-colors text-sm font-body"
              >
                Powered by Mamlin
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
