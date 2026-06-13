import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, CheckCircle2, Phone, ArrowRight, Download, Sprout, FlaskConical, Bug, Wheat, Droplets } from 'lucide-react';
import { products, categories } from '../assets/data';
import { Product } from '../types';
import ProductDetailModal from '../components/ProductDetailModal';

/* ── Category meta ── */
const categoryMeta: Record<string, {
  label: string;
  icon: React.ReactNode;
  desc: string;
  gradient: string;
  badge: string;
  badgeText: string;
}> = {
  pgr: {
    label: 'Plant Growth Regulators',
    icon: <Sprout size={22} />,
    desc: 'Boost crop vigor, flowering, and fruiting for maximum yield potential.',
    gradient: 'from-emerald-600 to-green-700',
    badge: 'bg-emerald-100 text-emerald-800',
    badgeText: 'PGR',
  },
  herbicide: {
    label: 'Herbicides',
    icon: <Leaf size={22} />,
    desc: 'Effective weed control solutions that protect your crops without compromise.',
    gradient: 'from-amber-500 to-orange-600',
    badge: 'bg-amber-100 text-amber-800',
    badgeText: 'Herbicide',
  },
  fungicide: {
    label: 'Fungicides',
    icon: <FlaskConical size={22} />,
    desc: 'Systemic and protective fungicidal action against a broad spectrum of diseases.',
    gradient: 'from-purple-600 to-violet-700',
    badge: 'bg-purple-100 text-purple-800',
    badgeText: 'Fungicide',
  },
  insecticide: {
    label: 'Insecticides',
    icon: <Bug size={22} />,
    desc: 'Powerful pest control with dual-mode action for lasting crop protection.',
    gradient: 'from-red-500 to-rose-600',
    badge: 'bg-red-100 text-red-800',
    badgeText: 'Insecticide',
  },
  fertilizer: {
    label: 'Fertilizers',
    icon: <Wheat size={22} />,
    desc: 'Balanced macro and micro-nutrient formulations for superior crop nutrition.',
    gradient: 'from-blue-500 to-cyan-600',
    badge: 'bg-blue-100 text-blue-800',
    badgeText: 'Fertilizer',
  },
};

const categoryOrder = ['pgr', 'herbicide', 'fungicide', 'insecticide', 'fertilizer'];

const Brochure: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.animate-on-scroll').forEach(el => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  const handleOpen  = (p: Product) => { setSelectedProduct(p); setIsModalOpen(true);  };
  const handleClose = ()            => { setSelectedProduct(null); setIsModalOpen(false); };

  /* Group products by category in defined order */
  const grouped = categoryOrder.reduce<Record<string, Product[]>>((acc, cat) => {
    acc[cat] = products.filter(p => p.category === cat);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Hero Banner ── */}
      <section className="relative bg-gradient-to-br from-green-950 via-green-900 to-green-800 pt-32 pb-20 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-lime-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-green-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-lime-400/15 text-lime-300 border border-lime-400/25 px-4 py-1.5 rounded-full text-sm font-body font-medium mb-5">
            <Droplets size={14} /> Complete Product Range
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
            Our Product <span className="text-lime-400">Brochure</span>
          </h1>
          <p className="text-green-200 font-body text-lg max-w-2xl mx-auto mb-8">
            Explore our complete range of agrochemical solutions — organized by category for easy reference.
          </p>

          {/* Category quick-jump pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {categoryOrder.map(cat => {
              const meta = categoryMeta[cat];
              return (
                <a
                  key={cat}
                  href={`#${cat}`}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold font-body transition-all hover:scale-105 ${meta.badge}`}
                >
                  {meta.badgeText}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { icon: '🧪', val: `${products.length}`, label: 'Total Products' },
              { icon: '🌾', val: `${categoryOrder.length}`, label: 'Categories'    },
              { icon: '👨‍🌾', val: '500+', label: 'Farmers Served'  },
              { icon: '🏆', val: '10+',  label: 'Years Experience' },
            ].map(s => (
              <div key={s.label} className="flex items-center justify-center gap-2 py-2">
                <span className="text-xl">{s.icon}</span>
                <div>
                  <div className="font-display text-lg font-bold text-green-800">{s.val}</div>
                  <div className="text-gray-500 text-xs font-body">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Category Sections ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {categoryOrder.map((cat, sIdx) => {
          const meta = categoryMeta[cat];
          const items = grouped[cat];
          if (!items || items.length === 0) return null;

          return (
            <section key={cat} id={cat} className="scroll-mt-24">

              {/* Section Header */}
              <div className="animate-on-scroll flex flex-col sm:flex-row sm:items-center gap-4 mb-10">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${meta.gradient} flex items-center justify-center text-white shadow-lg flex-shrink-0`}>
                  {meta.icon}
                </div>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900">{meta.label}</h2>
                  <p className="text-gray-500 font-body text-sm mt-0.5">{meta.desc}</p>
                </div>
                <div className="sm:ml-auto">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${meta.badge}`}>
                    {items.length} Product{items.length > 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className={`h-1 w-full rounded-full bg-gradient-to-r ${meta.gradient} opacity-20 mb-10`} />

              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((product, pIdx) => (
                  <div
                    key={product.id}
                    className="animate-on-scroll"
                    style={{ transitionDelay: `${pIdx * 0.08}s` }}
                  >
                    <div
                      onClick={() => handleOpen(product)}
                      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-green-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                    >
                      {/* Image with blurred bg */}
                      <div className="relative h-44 overflow-hidden bg-white">
                        {/* Blurred logo watermark */}
                        <div
                          className="absolute inset-0 flex items-center justify-center opacity-[0.008]"
                          style={{
                            backgroundImage: `url('${require("../assets/logo.webp")}')`,
                            backgroundSize: '150px',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                            filter: 'blur(3px)',
                          }}
                        />
                        {/* Subtle shadow overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/5" />
                        {/* Sharp product image */}
                        <img
                          src={product.image}
                          alt={product.name}
                          className="absolute inset-0 w-full h-full object-contain p-3 z-10 group-hover:scale-110 transition-transform duration-500 drop-shadow-md"
                          onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                        {/* Badge */}
                        <span className={`absolute top-3 left-3 z-20 text-xs font-semibold px-2.5 py-1 rounded-full ${meta.badge}`}>
                          {meta.badgeText}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-5">
                        {product.brand && (
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                            {product.brand}
                          </p>
                        )}
                        <h3 className="font-display text-gray-900 font-bold text-lg mb-1.5 group-hover:text-green-800 transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-gray-500 text-sm font-body leading-relaxed mb-3 line-clamp-2">
                          {product.description}
                        </p>

                        {/* Technical Details */}
                        {(product.technicalName || product.packing) && (
                          <div className="mb-3 pb-3 border-b border-gray-100 space-y-1.5">
                            {product.technicalName && (
                              <div>
                                <p className="text-xs font-semibold text-gray-500 uppercase">Technical:</p>
                                <p className="text-xs text-gray-700">{product.technicalName}</p>
                              </div>
                            )}
                            {product.packing && (
                              <div>
                                <p className="text-xs font-semibold text-gray-500 uppercase">Packing:</p>
                                <p className="text-xs text-gray-700">{product.packing}</p>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Features */}
                        <ul className="space-y-1 mb-4">
                          {product.features.slice(0, 2).map((f, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-gray-600 font-body">
                              <CheckCircle2 size={13} className="text-green-600 flex-shrink-0 mt-0.5" />
                              {f}
                            </li>
                          ))}
                        </ul>

                        {/* Crops */}
                        <div className="flex flex-wrap gap-1.5">
                          {product.crops.slice(0, 3).map(crop => (
                            <span
                              key={crop}
                              className="inline-flex items-center gap-1 text-xs text-green-700 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full font-body"
                            >
                              <Leaf size={9} />
                              {crop}
                            </span>
                          ))}
                          {product.crops.length > 3 && (
                            <span className="text-xs text-gray-400 font-body">+{product.crops.length - 3} more</span>
                          )}
                        </div>
                      </div>

                      {/* Bottom bar */}
                      <div className={`h-0.5 bg-gradient-to-r ${meta.gradient} scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300`} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* ── CTA Banner ── */}
      <section className="bg-gradient-to-r from-green-800 to-green-700 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Need Expert Advice?
          </h2>
          <p className="text-green-200 font-body text-lg mb-8 max-w-xl mx-auto">
            Our agrochemical experts are ready to help you choose the right products for your crops.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-lime-400 text-green-950 px-7 py-3.5 rounded-full font-semibold font-body hover:bg-lime-300 transition-all shadow-lg hover:shadow-lime-400/30"
            >
              <Phone size={16} /> Contact Us
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white px-7 py-3.5 rounded-full font-medium font-body hover:bg-white/20 transition-all"
            >
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Modal */}
      <ProductDetailModal product={selectedProduct} isOpen={isModalOpen} onClose={handleClose} />
    </div>
  );
};

export default Brochure;
