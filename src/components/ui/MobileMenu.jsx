import { X, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const MobileMenu = ({ isOpen, onClose }) => {
  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Resources', href: '/docs' },
    { label: 'Contact', href: '/contact' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop - Starts below header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 top-26 bg-blur/60 backdrop-blur-sm z-[50]"
          />

          {/* Mobile Menu Overlay - Positioned specifically UNDERNEATH header */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-26 right-0 bottom-0 w-full bg-blur z-[50]"
          >
            {/* Navigation - No longer needs pt-20 because it starts at header line */}
            <nav className="flex-1 px-4 sm:px-6 pt-10"> 
              <motion.div 
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={item.href}
                      onClick={onClose}
                      className="flex items-center gap-2 text-xl font-bold text-white uppercase tracking-widest py-2 font-jakarta transition-opacity hover:opacity-70"
                    >
                      {item.label}
                      {item.label === 'Services' && <ChevronDown className="w-4 h-4" />}
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
