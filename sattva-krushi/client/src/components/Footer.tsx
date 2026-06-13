import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink, Leaf, Facebook, Linkedin, Instagram, Twitter } from 'lucide-react';
import sattvaCrushiLogo from '../assets/logo.webp';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-green-900 to-green-950 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section with CTA */}
        <div className="py-12 border-b border-green-800/30">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-2xl font-bold text-white mb-2">Ready to Grow Better?</h3>
              <p className="text-green-100 text-sm font-body">Download our comprehensive product brochure and discover solutions for your farm.</p>
            </div>
            <div className="flex gap-3">
              <a href="https://drive.google.com/file/d/12Tf0D8wqlZLmmFAY5J32P8Ui_X_a_Bj8/view"
                 target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-2 bg-lime-500 hover:bg-lime-400 text-green-950 px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-lime-500/30">
                <ExternalLink size={16} /> Download Brochure
              </a>
              <Link to="/contact"
                    className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 border border-green-600">
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <img src={sattvaCrushiLogo} alt="Sattva Krushi Rasayan" className="w-20 h-20 object-contain mb-3" />
              <h3 className="font-display text-xl font-bold text-white">Sattva Krushi</h3>
              <p className="text-green-300 text-xs font-body mt-0.5">Rasayan Solutions</p>
            </div>
            <p className="text-green-100 text-sm font-body leading-relaxed mb-6">
              Empowering farmers with advanced agrochemical solutions for sustainable and productive agriculture.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Twitter, href: '#', label: 'Twitter' },
              ].map((social, idx) => (
                <a key={idx}
                   href={social.href}
                   title={social.label}
                   className="w-10 h-10 rounded-full bg-green-800 hover:bg-lime-500 text-white hover:text-green-950 flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-white font-semibold mb-5 text-sm uppercase tracking-wider flex items-center gap-2">
              <div className="w-1 h-4 bg-lime-500 rounded-full"></div>
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'Products', href: '/products' },
                { label: 'Brochure', href: '/brochure' },
              ].map(item => (
                <li key={item.href}>
                  <Link to={item.href} className="text-green-100 hover:text-lime-400 text-sm font-body transition-colors duration-300 flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-1.5 h-px bg-lime-400 transition-all duration-300"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-white font-semibold mb-5 text-sm uppercase tracking-wider flex items-center gap-2">
              <div className="w-1 h-4 bg-lime-500 rounded-full"></div>
              Categories
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Herbicides', cat: 'herbicide' },
                { label: 'Fungicides', cat: 'fungicide' },
                { label: 'Insecticides', cat: 'insecticide' },
                { label: 'PGR', cat: 'pgr' },
                { label: 'Fertilizers', cat: 'fertilizer' },
              ].map(item => (
                <li key={item.cat}>
                  <Link to={`/products`} className="text-green-100 hover:text-lime-400 text-sm font-body transition-colors duration-300 flex items-center gap-1.5 group">
                    <Leaf size={12} className="text-lime-500" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-white font-semibold mb-5 text-sm uppercase tracking-wider flex items-center gap-2">
              <div className="w-1 h-4 bg-lime-500 rounded-full"></div>
              Get In Touch
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-green-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={18} className="text-lime-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-lime-400 mb-1">Address</p>
                  <p className="text-green-100 text-sm font-body">Plot No. 82, Udhyog Nagar, Navagam, Kamrej, Surat - 394185, Gujarat, India</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-green-800 flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-lime-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-lime-400 mb-1">Phone</p>
                  <a href="tel:+919824900081" className="text-green-100 hover:text-lime-400 text-sm font-body transition-colors duration-300">+91 98249 00081</a>
                </div>
              </div>
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-green-800 flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-lime-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-lime-400 mb-1">Email</p>
                  <a href="mailto:info@sattvakrushirasayan.com" className="text-green-100 hover:text-lime-400 text-sm font-body transition-colors duration-300">info@sattvakrushirasayan.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-green-800/30 bg-green-950/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-green-300 text-sm font-body">© {currentYear} Sattva Krushi Rasayan. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-green-300 hover:text-lime-400 text-xs font-body transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="text-green-300 hover:text-lime-400 text-xs font-body transition-colors duration-300">Terms & Conditions</a>
              <p className="text-green-400 text-xs font-body">Designed by <span className="font-semibold">Nishant Talaviya</span></p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
