import React, { useEffect, useRef } from 'react';
import { X, Leaf, CheckCircle2, Phone, ShoppingBag, ChevronRight } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const categoryColors: Record<string, { bg: string; text: string; dot: string }> = {
  herbicide: { bg: 'bg-amber-50',   text: 'text-amber-700',  dot: 'bg-amber-500'  },
  fungicide: { bg: 'bg-purple-50',  text: 'text-purple-700', dot: 'bg-purple-500' },
  insecticide:{ bg: 'bg-red-50',    text: 'text-red-700',    dot: 'bg-red-500'    },
  pgr:       { bg: 'bg-emerald-50', text: 'text-emerald-700',dot: 'bg-emerald-500'},
  fertilizer:{ bg: 'bg-blue-50',   text: 'text-blue-700',   dot: 'bg-blue-500'   },
};

const categoryLabel: Record<string, string> = {
  herbicide: 'Herbicide',
  fungicide: 'Fungicide',
  insecticide: 'Insecticide',
  pgr: 'Plant Growth Regulator',
  fertilizer: 'Fertilizer',
};

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, isOpen, onClose }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  /* Lock body scroll when modal is open */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  /* Close on Escape key */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!product) return null;

  const colors = categoryColors[product.category] || { bg: 'bg-gray-50', text: 'text-gray-700', dot: 'bg-gray-500' };
  const label  = categoryLabel[product.category]  || product.category;

  return (
    <>
      {/* ── Backdrop ── */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 ${
          isOpen ? 'bg-black/60 backdrop-blur-sm' : 'bg-transparent pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* ── Modal Sheet ── */}
      <div
        aria-modal="true"
        role="dialog"
        aria-label={product?.name}
        className={`fixed z-50 transition-all duration-500 ease-out
          /* Mobile: bottom sheet */
          bottom-0 left-0 right-0 max-h-[92dvh] rounded-t-3xl
          /* Desktop: centered dialog */
          sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2
          sm:rounded-3xl sm:max-h-[90vh] sm:w-full sm:max-w-2xl
          bg-white shadow-2xl overflow-hidden flex flex-col
          ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full sm:translate-y-8 opacity-0 pointer-events-none'}
        `}
        onClick={e => e.stopPropagation()}
      >
        {/* Drag handle (mobile) */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden flex-shrink-0">
          <div className="w-10 h-1 rounded-full bg-gray-300" />
        </div>

        {/* ── Image Header ── */}
        <div className="relative flex-shrink-0 h-52 sm:h-64 bg-white overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain"
            onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
          {/* Subtle overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-transparent to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-green-100 hover:bg-green-200 rounded-full transition-all duration-200 group"
            aria-label="Close"
          >
            <X size={20} className="text-green-700 group-hover:rotate-90 transition-transform duration-200" />
          </button>

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${colors.bg} ${colors.text}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
              {label}
            </span>
          </div>

          {/* Product name over image */}
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
            {product.brand && (
              <p className="text-white/80 text-sm sm:text-base font-body mb-2">{product.brand}</p>
            )}
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
              {product.name}
            </h2>
          </div>
        </div>

        {/* ── Scrollable Content ── */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain">
          <div className="p-5 sm:p-7 space-y-6">

            {/* Description */}
            <p className="text-gray-600 font-body text-sm sm:text-base leading-relaxed">
              {product.description}
            </p>

            {/* ── Product Information ── */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {product.brand && (
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                  <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1">Brand</p>
                  <p className="font-display text-gray-900 font-semibold">{product.brand}</p>
                </div>
              )}
              {product.technicalName && (
                <div className="p-4 rounded-xl bg-purple-50 border border-purple-100">
                  <p className="text-xs font-semibold text-purple-700 uppercase tracking-wider mb-1">Technical Name</p>
                  <p className="font-body text-sm text-gray-700 leading-snug">{product.technicalName}</p>
                </div>
              )}
              {product.packing && (
                <div className="p-4 rounded-xl bg-orange-50 border border-orange-100">
                  <p className="text-xs font-semibold text-orange-700 uppercase tracking-wider mb-1">Packing</p>
                  <p className="font-body text-sm text-gray-700">{product.packing}</p>
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-green-100 flex items-center justify-center">
                  <CheckCircle2 size={15} className="text-green-700" />
                </div>
                <h3 className="font-display text-gray-900 font-semibold text-base sm:text-lg">Key Features</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-green-50 border border-green-100"
                  >
                    <div className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-green-200 flex items-center justify-center">
                      <ChevronRight size={12} className="text-green-800" />
                    </div>
                    <p className="text-gray-700 font-body text-sm leading-snug">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Suitable Crops ── */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-lime-100 flex items-center justify-center">
                  <Leaf size={15} className="text-lime-700" />
                </div>
                <h3 className="font-display text-gray-900 font-semibold text-base sm:text-lg">Suitable Crops</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.crops.map(crop => (
                  <span
                    key={crop}
                    className="inline-flex items-center gap-1.5 text-sm font-body font-medium px-3.5 py-1.5 rounded-full bg-white border-2 border-green-200 text-green-800 hover:bg-green-50 transition-colors"
                  >
                    <Leaf size={13} className="text-green-500" />
                    {crop}
                  </span>
                ))}
              </div>
            </div>

            {/* ── Usage tip banner ── */}
            <div className="rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 p-4 flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">🌾</span>
              <div>
                <p className="font-display font-semibold text-amber-800 text-sm mb-0.5">Application Tip</p>
                <p className="text-amber-700 font-body text-xs leading-relaxed">
                  For best results, apply during early morning or evening hours. Always follow label instructions and local agricultural guidelines.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* ── Sticky Action Bar ── */}
        <div className="flex-shrink-0 p-4 sm:p-6 border-t border-gray-100 bg-white flex flex-col sm:flex-row gap-3">
          <button
            onClick={onClose}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 border-2 border-gray-200 text-gray-700 rounded-2xl font-body font-medium hover:bg-gray-50 hover:border-gray-300 transition-all text-sm"
          >
            <X size={15} />
            Close
          </button>
          <a
            href="/contact"
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-green-700 to-green-600 text-white rounded-2xl font-body font-semibold hover:from-green-600 hover:to-green-500 transition-all shadow-lg shadow-green-700/30 text-sm"
          >
            <Phone size={15} />
            Enquire Now
          </a>
        </div>
      </div>
    </>
  );
};

export default ProductDetailModal;
