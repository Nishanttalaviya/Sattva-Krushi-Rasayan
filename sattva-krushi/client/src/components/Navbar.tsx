import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu, X, ChevronDown,
  Home, Package, Info, Camera, BookOpen,
  FileText, Phone, Leaf, Sprout, FlaskConical,
  Bug, Wheat
} from 'lucide-react';
import sattvaCrushiLogo from '../assets/sattva_krushi.webp';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen]             = useState(false);
  const [scrolled, setScrolled]         = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setProductsOpen(false);
    setScrolled(window.scrollY > 50);
  }, [location.pathname]);

  const isHome      = location.pathname === '/';
  const transparent = isHome && !scrolled;

  const navLinks = [
    { to: '/',       label: 'Home',    icon: <Home      size={14} /> },
    { to: '/about',  label: 'About',   icon: <Info      size={14} /> },
    { to: '/gallery',label: 'Gallery', icon: <Camera    size={14} /> },
    { to: '/blog',   label: 'Blog',    icon: <BookOpen  size={14} /> },
  ];

  const productCategories = [
    { label: 'Herbicides',   href: '/products?category=herbicide',   icon: <Leaf       size={13} />, color: 'text-amber-600'  },
    { label: 'Fungicides',   href: '/products?category=fungicide',   icon: <FlaskConical size={13} />, color: 'text-purple-600' },
    { label: 'Insecticides', href: '/products?category=insecticide', icon: <Bug        size={13} />, color: 'text-red-500'    },
    { label: 'PGR',          href: '/products?category=pgr',         icon: <Sprout     size={13} />, color: 'text-emerald-600'},
    { label: 'Fertilizers',  href: '/products?category=fertilizer',  icon: <Wheat      size={13} />, color: 'text-blue-600'   },
  ];

  const base = transparent
    ? 'bg-transparent border-transparent py-3.5'
    : 'bg-white/95 backdrop-blur-lg border-green-100 shadow-lg shadow-green-900/5 py-2';

  const linkBase = `flex items-center gap-1.5 text-sm font-medium font-body transition-all duration-200 rounded-lg px-3 py-1.5`;

  const linkCls = (active: boolean) =>
    `${linkBase} ${
      transparent
        ? active
          ? 'text-lime-400 bg-white/10'
          : 'text-white/90 hover:text-lime-300 hover:bg-white/10'
        : active
          ? 'text-green-700 bg-green-50'
          : 'text-gray-700 hover:text-green-700 hover:bg-green-50'
    }`;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${base}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">

          {/* ─── Logo ─── */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <img
              src={sattvaCrushiLogo}
              alt="Sattva Krushi Rasayan"
              className="w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className={`hidden sm:block leading-tight transition-all duration-300 ${transparent ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}`}>
              <p className="font-display text-sm font-bold text-green-800 whitespace-nowrap">Sattva Krushi</p>
              <p className="text-[11px] text-green-500 font-body whitespace-nowrap">Rasayan</p>
            </div>
          </Link>

          {/* ─── Desktop Nav ─── */}
          <div className="hidden lg:flex items-center gap-1">

            {/* Home, About, Gallery, Blog */}
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={linkCls(location.pathname === link.to)}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}

            {/* Products dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <Link
                to="/products"
                className={`${linkCls(location.pathname.startsWith('/products'))} pr-2`}
              >
                <Package size={14} />
                Products
                <ChevronDown
                  size={12}
                  className={`ml-0.5 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`}
                />
              </Link>

              {/* Dropdown */}
              <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white rounded-2xl shadow-2xl shadow-green-900/10 border border-gray-100 overflow-hidden transition-all duration-200 origin-top ${
                productsOpen
                  ? 'opacity-100 scale-100 pointer-events-auto translate-y-0'
                  : 'opacity-0 scale-95 pointer-events-none -translate-y-1'
              }`}>
                <div className="p-2">
                  <p className="text-[10px] font-body font-bold text-gray-400 uppercase tracking-widest px-3 py-1.5">
                    Categories
                  </p>
                  {productCategories.map(cat => (
                    <Link
                      key={cat.href}
                      to={cat.href}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors font-body group/item"
                    >
                      <span className={`${cat.color} group-hover/item:scale-110 transition-transform`}>
                        {cat.icon}
                      </span>
                      {cat.label}
                    </Link>
                  ))}
                  <div className="mx-2 border-t border-gray-100 mt-1 pt-1">
                    <Link
                      to="/products"
                      className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-50 rounded-xl transition-colors font-body"
                    >
                      <Package size={11} />
                      View All Products →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Brochure */}
            <a
              href="https://drive.google.com/file/d/12Tf0D8wqlZLmmFAY5J32P8Ui_X_a_Bj8/view"
              target="_blank"
              rel="noopener noreferrer"
              className={linkCls(false)}
            >
              <FileText size={14} />
              Brochure
            </a>

            {/* Contact — CTA pill */}
            <Link
              to="/contact"
              className={`ml-2 flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold font-body transition-all duration-300 ${
                transparent
                  ? 'bg-lime-400 text-green-950 hover:bg-lime-300 shadow-lg shadow-lime-500/25'
                  : 'bg-green-700 text-white hover:bg-green-600 shadow-md shadow-green-700/25'
              }`}
            >
              <Phone size={13} />
              Contact Us
            </Link>
          </div>

          {/* ─── Mobile hamburger ─── */}
          <button
            onClick={() => setIsOpen(prev => !prev)}
            aria-label="Toggle menu"
            className={`lg:hidden p-2 rounded-xl transition-colors ${
              transparent ? 'text-white hover:bg-white/10' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ─── Mobile Menu ─── */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
        isOpen ? 'max-h-[640px] opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-white border-t border-gray-100 shadow-xl">
          <div className="px-4 py-4 space-y-0.5">

            {/* Regular links */}
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-body font-medium text-sm transition-colors ${
                  location.pathname === link.to
                    ? 'bg-green-50 text-green-700'
                    : 'text-gray-800 hover:bg-green-50 hover:text-green-700'
                }`}
              >
                <span className={location.pathname === link.to ? 'text-green-600' : 'text-gray-400'}>
                  {link.icon}
                </span>
                {link.label}
              </Link>
            ))}

            {/* Products */}
            <Link
              to="/products"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-body font-medium text-sm transition-colors ${
                location.pathname.startsWith('/products')
                  ? 'bg-green-50 text-green-700'
                  : 'text-gray-800 hover:bg-green-50 hover:text-green-700'
              }`}
            >
              <span className={location.pathname.startsWith('/products') ? 'text-green-600' : 'text-gray-400'}>
                <Package size={14} />
              </span>
              Our Products
            </Link>

            {/* Product sub-categories */}
            <div className="ml-4 pl-3 border-l-2 border-green-100 space-y-0.5 py-1">
              {productCategories.map(cat => (
                <Link
                  key={cat.href}
                  to={cat.href}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-gray-500 hover:text-green-700 hover:bg-green-50 font-body transition-colors"
                >
                  <span className={cat.color}>{cat.icon}</span>
                  {cat.label}
                </Link>
              ))}
            </div>

            {/* Brochure */}
            <a
              href="https://drive.google.com/file/d/12Tf0D8wqlZLmmFAY5J32P8Ui_X_a_Bj8/view"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 rounded-xl font-body font-medium text-sm text-gray-800 hover:bg-green-50 hover:text-green-700 transition-colors"
            >
              <span className="text-gray-400"><FileText size={14} /></span>
              Brochure
            </a>

            {/* Contact CTA */}
            <div className="pt-2 pb-1">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 w-full bg-green-700 text-white py-3 rounded-2xl font-body font-semibold text-sm hover:bg-green-600 transition-colors shadow-md shadow-green-700/20"
              >
                <Phone size={15} />
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
