import { Link } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/login', label: 'Login' },
    { path: '/signup', label: 'Sign Up' },
  ];

  return (
    <footer className="bg-[#080808] border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-gold font-display font-bold text-2xl">EVENTRA</span>
            </div>
            <p className="text-text-muted text-sm max-w-xs">
              Crafting the extraordinary, one event at a time.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="text-text-muted hover:text-gold transition-colors duration-200"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-gold font-body text-sm font-semibold uppercase tracking-wider">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-text-muted hover:text-gold transition-colors duration-200 text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4">
            <h3 className="text-gold font-body text-sm font-semibold uppercase tracking-wider">
              Contact
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-text-muted text-sm">
                <Mail size={16} className="text-gold" />
                <span>hello@eventra.com</span>
              </div>
              <div className="flex items-center space-x-3 text-text-muted text-sm">
                <Phone size={16} className="text-gold" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3 text-text-muted text-sm">
                <MapPin size={16} className="text-gold" />
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gold/20">
          <p className="text-center text-text-muted text-sm">
            © 2025 Eventra. Crafted for the extraordinary.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
