import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
  ];

  const isActiveLink = (path) => location.pathname === path;

  return (
    <>
      {/* Desktop Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-black/80 backdrop-blur-md border-b border-gold/20 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center space-x-2 text-gold font-display font-bold text-xl"
            >
              <span className="text-gold">✦</span>
              <span>EVENTRA</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-lg font-bold transition-all duration-300 px-4 py-2 rounded-lg ${
                    isActiveLink(link.path)
                      ? 'text-gold bg-gold/10 shadow-lg shadow-gold/30 scale-105'
                      : 'text-text-muted hover:text-gold hover:bg-gold/5'
                  }`}
                >
                  {link.label}
                  {isActiveLink(link.path) && (
                    <motion.div
                      layoutId="activeLink"
                      className="absolute -bottom-1 left-0 right-0 h-1 bg-gold rounded-full"
                      initial={false}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-gold border border-gold/30 rounded-full hover:bg-gold hover:text-bg transition-all duration-200"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-6 py-2 text-sm font-semibold text-bg bg-gradient-to-r from-gold to-gold-light rounded-full hover:scale-105 transition-transform duration-200 hover:shadow-lg hover:shadow-gold/30"
              >
                Sign Up
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden text-gold hover:text-gold-light transition-colors"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-bg md:hidden"
          >
            <div className="flex flex-col h-full">
              {/* Mobile Header */}
              <div className="flex items-center justify-between p-5 border-b border-gold/20">
                <div className="flex items-center space-x-2 text-gold font-display font-bold text-xl">
                  <span className="text-gold">✦</span>
                  <span>EVENTRA</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gold hover:text-gold-light transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Mobile Navigation */}
              <div className="flex-1 flex flex-col items-center justify-center space-y-8">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-2xl font-display font-medium transition-colors ${
                        isActiveLink(link.path)
                          ? 'text-gold'
                          : 'text-text hover:text-gold'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Mobile CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col items-center space-y-4 pt-8"
                >
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full px-8 py-3 text-center text-gold border border-gold/30 rounded-full hover:bg-gold hover:text-bg transition-all duration-200"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full px-8 py-3 text-center text-bg bg-gradient-to-r from-gold to-gold-light rounded-full hover:scale-105 transition-transform duration-200 hover:shadow-lg hover:shadow-gold/30"
                  >
                    Sign Up
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
