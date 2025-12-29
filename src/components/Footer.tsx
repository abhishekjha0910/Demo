
import { Anchor, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-navy-deep text-white border-t border-white/10">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                <Anchor className="w-6 h-6 text-accent-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl">MarineTech</span>
                <span className="text-xs text-white/50 tracking-wider">GLOBAL SOLUTIONS</span>
              </div>
            </Link>
            <p className="text-white/60 leading-relaxed">
              Premier global supplier of marine machinery, automation parts, and electrical components.
              Keeping your fleet moving since 2010.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-display text-lg font-bold">Quick Links</h3>
            <ul className="space-y-4">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Products', path: '/products' },
                { name: 'Services', path: '/services' },
                { name: 'Industries', path: '/industries' },
                { name: 'Tracking Portal', path: '/tracking' },
                { name: 'Engineering Tools', path: '/tools' },
                { name: 'Client Portal', path: '/login' },
                { name: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-accent transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-6">
            <h3 className="font-display text-lg font-bold">Products</h3>
            <ul className="space-y-4">
              {[
                'Automation Systems',
                'Marine Electronics',
                'Sensors & Transmitters',
                'Hydraulic Pumps',
                'Safety Equipment',
              ].map((item) => (
                <li key={item}>
                  <Link to="/products" className="text-white/60 hover:text-accent transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="font-display text-lg font-bold">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/60">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-1" />
                <span>
                  Office 102, Maritime Business Centre,<br />
                  Dubai Maritime City, UAE
                </span>
              </li>
              <li className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href="tel:+97141234567">+971 4 123 4567</a>
              </li>
              <li className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:sales@marinetech-dubai.com">sales@marinetech.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} MarineTech Global Solutions. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
