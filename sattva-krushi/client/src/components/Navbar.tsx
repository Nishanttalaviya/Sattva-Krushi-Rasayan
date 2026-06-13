import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Leaf } from 'lucide-react';
import sattvaCrushiLogo from '../assets/sattva_krushi.webp';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen]             = useState(false);
  const [scrolled, setScrolled]         = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const location = useLocation();

  /* ── Scroll listener ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll(); // evaluate immediately on mount
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Close menus on page change ── */
  useEffect(() => {
    setIsOpen(false);
    setProductsOpen(false);
    // re-evaluate scroll on page change (other pages always start at top)
    setScrolled(window.scrollY > 50);
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  /**
   * Transparent only when: on home page AND not yet scrolled past hero
   * Every other page is always solid
   */
  const transparent = isHome && !scrolled;

  const productCategories = [
    { label: 'Herbicides',   href: '/products?category=herbicide'   },
    { label: 'Fungicides',   href: '/products?category=fungicide'   },
    { label: 'Insecticides', href: '/products?category=insecticide' },
    { label: 'PGR',          href: '/products?category=pgr'         },
    { label: 'Fertilizers',  href: '/products?category=fertilizer'  },
  ];

  /* ── Link colour helper ── */
  const linkCls = (active: boolean) =>
    `font-body text-sm font-medium transition-colors duration-300 ${
      transparent
        ? active ? 'text-lime-400' : 'text-white hover:text-lime-300'
        : active ? 'text-green-700' : 'text-gray-700 hover:text-green-700'
    }`;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        transparent
          ? 'bg-transparent border-b border-transparent py-3'
          : 'bg-white border-b border-green-100 shadow-md py-2'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <img
              src={sattvaCrushiLogo}
              alt="Sattva Krushi Rasayan"
              className="w-12 h-12 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            {!transparent && (
              <div className="hidden sm:block leading-tight">
                <p className="font-display text-sm font-bold text-green-800">Sattva Krushi</p>
                <p className="text-xs text-green-600 font-body">Rasayan</p>
              </div>
            )}
          </Link>

          {/* ── Desktop links ── */}
          <div className="hidden md:flex items-center gap-7">

            <Link to="/" className={linkCls(location.pathname === '/')}>
              Home
            </Link>

            {/* Products with hover dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <Link
                to="/products"
                className={`flex items-center gap-1 ${linkCls(location.pathname.startsWith('/products'))}`}
              >
                Our Products
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`}
                />
              </Link>

              {/* Dropdown panel */}
              <div
                className={`absolute top-full left-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-green-50 overflow-hidden transition-all duration-200 ${
                  productsOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
                }`}
              >
                <div className="p-1.5">
                  {productCategories.map(cat => (
                    <Link
                      key={cat.href}
                      to={cat.href}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-xl transition-colors font-body"
                    >
                      <Leaf size={11} className="text-green-500 flex-shrink-0" />
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/about" className={linkCls(location.pathname === '/about')}>
              About Us
            </Link>

            <a
              href="https://drive.google.com/file/d/12Tf0D8wqlZLmmFAY5J32P8Ui_X_a_Bj8/view"
              target="_blank"
              rel="noopener noreferrer"
              className={`font-body text-sm font-medium transition-colors duration-300 ${
                transparent ? 'text-white hover:text-lime-300' : 'text-gray-700 hover:text-green-700'
              }`}
            >
              Brochure
            </a>

            <Link
              to="/contact"
              className={`px-5 py-2 rounded-full text-sm font-semibold font-body transition-all duration-300 ${
                transparent
                  ? 'bg-lime-400 text-green-950 hover:bg-lime-300 shadow-lg shadow-lime-400/30'
                  : 'bg-green-700 text-white hover:bg-green-600 shadow-md shadow-green-700/20'
              }`}
            >
              Contact Us
            </Link>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setIsOpen(prev => !prev)}
            aria-label="Toggle menu"
            className={`md:hidden p-2 rounded-lg transition-colors duration-200 ${
              transparent
                ? 'text-white hover:bg-white/10'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white border-t border-green-100 shadow-xl">
          <div className="px-4 py-4 space-y-1">
            {[
              { to: '/',        label: 'Home'       },
              { to: '/about',   label: 'About Us'   },
            ].map(item => (
              <Link
                key={item.to}
                to={item.to}
                className={`block px-3 py-2.5 rounded-xl font-body font-medium text-sm transition-colors ${
                  location.pathname === item.to
                    ? 'bg-green-50 text-green-700'
                    : 'text-gray-800 hover:bg-green-50 hover:text-green-700'
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link
              to="/products"
              className={`block px-3 py-2.5 rounded-xl font-body font-medium text-sm transition-colors ${
                location.pathname.startsWith('/products')
                  ? 'bg-green-50 text-green-700'
                  : 'text-gray-800 hover:bg-green-50 hover:text-green-700'
              }`}
            >
              Our Products
            </Link>

            {/* Sub categories */}
            <div className="ml-3 pl-3 border-l-2 border-green-100 space-y-0.5">
              {productCategories.map(cat => (
                <Link
                  key={cat.href}
                  to={cat.href}
                  className="flex items-center gap-2 px-2 py-1.5 text-xs text-gray-500 hover:text-green-700 font-body transition-colors rounded-lg hover:bg-green-50"
                >
                  <Leaf size={10} className="text-green-400" />
                  {cat.label}
                </Link>
              ))}
            </div>

            <a
              href="https://drive.google.com/file/d/12Tf0D8wqlZLmmFAY5J32P8Ui_X_a_Bj8/view"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-2.5 rounded-xl font-body font-medium text-sm text-gray-800 hover:bg-green-50 hover:text-green-700 transition-colors"
            >
              Brochure
            </a>

            <div className="pt-2">
              <Link
                to="/contact"
                className="block w-full bg-green-700 text-white text-center py-3 rounded-2xl font-body font-semibold hover:bg-green-600 transition-colors shadow-md"
              >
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
