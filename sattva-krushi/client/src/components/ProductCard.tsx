import React from 'react';
import { Leaf, Eye } from 'lucide-react';
import { Product } from '../types';
import logo from '../assets/logo.webp';

interface Props {
  product: Product;
  onViewDetails?: (product: Product) => void;
}

const categoryColors: Record<string, { pill: string }> = {
  herbicide:   { pill: 'bg-amber-100  text-amber-800'   },
  fungicide:   { pill: 'bg-purple-100 text-purple-800'  },
  insecticide: { pill: 'bg-red-100    text-red-800'     },
  pgr:         { pill: 'bg-emerald-100 text-emerald-800'},
  fertilizer:  { pill: 'bg-blue-100   text-blue-800'   },
};

const ProductCard: React.FC<Props> = ({ product, onViewDetails }) => {
  const colors = categoryColors[product.category] || { pill: 'bg-gray-100 text-gray-700' };

  const handleClick = () => {
    if (onViewDetails) onViewDetails(product);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`View details for ${product.name}`}
      onClick={handleClick}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') handleClick(); }}
      className="group relative bg-white rounded-2xl overflow-hidden cursor-pointer border border-gray-100 hover:border-green-200 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 active:scale-[0.98] select-none"
    >
      {/* ── Product Image Area ── */}
      <div className="relative h-52 overflow-hidden bg-white">
        {/* Blurred Logo Watermark */}
        <div
          className="absolute inset-0 flex items-center justify-center opacity-[0.008]"
          style={{
            backgroundImage: `url('${logo}')`,
            backgroundSize: '200px',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            filter: 'blur(3px)',
          }}
        />

        {/* Subtle shadow overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/5" />

        {/* Actual product image — clear, centered */}
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-contain p-4 z-10 group-hover:scale-110 transition-transform duration-500 drop-shadow-md"
          onError={e => {
            const t = e.target as HTMLImageElement;
            t.style.display = 'none';
          }}
        />

        {/* Category badge */}
        <div className="absolute top-3 left-3 z-20">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize backdrop-blur-sm ${colors.pill}`}>
            {product.category}
          </span>
        </div>

        {/* Hover overlay with "View Details" */}
        <div className="absolute inset-0 z-20 bg-green-900/70 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 p-4">
          <div className="text-center mb-3">
            {product.brand && (
              <p className="text-white/70 text-xs font-body mb-1">{product.brand}</p>
            )}
            <h4 className="text-white font-display font-bold text-sm">{product.name}</h4>
          </div>
          <div className="flex items-center gap-2 bg-white text-green-800 px-4 py-2 rounded-full font-body font-semibold text-sm shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <Eye size={15} />
            View Details
          </div>
        </div>
      </div>

      {/* ── Card Body ── */}
      <div className="p-4 sm:p-5">
        {product.brand && (
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
            {product.brand}
          </p>
        )}
        <h3 className="font-display text-gray-900 font-bold text-lg mb-1.5 group-hover:text-green-800 transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm font-body leading-relaxed mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Crop tags */}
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
            <span className="text-xs text-gray-400 font-body px-1.5 py-0.5">
              +{product.crops.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="h-0.5 bg-gradient-to-r from-green-500 to-lime-400 transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
    </div>
  );
};

export default ProductCard;
