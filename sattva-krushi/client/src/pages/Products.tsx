import React, { useState } from 'react';
import { Search, Sprout, Leaf, FlaskConical, Bug, Wheat, ChevronDown } from 'lucide-react';
import { products, categories } from '../assets/data';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import ProductDetailModal from '../components/ProductDetailModal';

const categoryMeta: Record<string, {
  icon: React.ReactNode;
  gradient: string;
}> = {
  pgr: {
    icon: <Sprout size={22} />,
    gradient: 'from-emerald-600 to-green-700',
  },
  herbicide: {
    icon: <Leaf size={22} />,
    gradient: 'from-amber-500 to-orange-600',
  },
  fungicide: {
    icon: <FlaskConical size={22} />,
    gradient: 'from-purple-600 to-violet-700',
  },
  insecticide: {
    icon: <Bug size={22} />,
    gradient: 'from-red-500 to-rose-600',
  },
  fertilizer: {
    icon: <Wheat size={22} />,
    gradient: 'from-blue-500 to-cyan-600',
  },
};

const categoryOrder = ['pgr', 'herbicide', 'fungicide', 'insecticide', 'fertilizer'];

const Products: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filtered = products.filter(p => {
    const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const grouped = categoryOrder.reduce<Record<string, Product[]>>((acc, cat) => {
    acc[cat] = filtered.filter(p => p.category === cat);
    return acc;
  }, {});

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const getCategoryLabel = (catId: string) => {
    return categories.find(c => c.id === catId)?.label || catId;
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-lime-600 text-sm font-body font-medium uppercase tracking-wider">Agrochemical Solutions</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">Our Products</h1>
          <p className="text-gray-500 font-body max-w-xl mx-auto">Advanced formulations for superior crop protection and yield enhancement</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="mb-12 flex flex-col sm:flex-row gap-4 items-center justify-center">
          <div className="relative w-full max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-green-500 bg-white w-full"
            />
          </div>

          {/* Category Dropdown */}
          <div className="relative w-full sm:w-auto">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full sm:w-48 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-body bg-white hover:border-green-300 focus:outline-none focus:ring-2 focus:ring-green-500 flex items-center justify-between gap-2 transition-all"
            >
              <span className="truncate">{selectedCategory === 'all' ? 'All Categories' : getCategoryLabel(selectedCategory)}</span>
              <ChevronDown size={16} className={`text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full px-4 py-3 text-left text-sm font-body hover:bg-green-50 transition-colors border-b border-gray-100 ${selectedCategory === 'all' ? 'bg-green-50 text-green-700 font-semibold' : 'text-gray-700'}`}
                >
                  All Categories
                </button>
                {categoryOrder.map(catId => (
                  <button
                    key={catId}
                    onClick={() => {
                      setSelectedCategory(catId);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full px-4 py-3 text-left text-sm font-body hover:bg-green-50 transition-colors border-b border-gray-100 last:border-b-0 flex items-center gap-2 ${selectedCategory === catId ? 'bg-green-50 text-green-700 font-semibold' : 'text-gray-700'}`}
                  >
                    <span className="text-lg">{categoryMeta[catId].icon}</span>
                    {getCategoryLabel(catId)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Close dropdown when clicking outside */}
        {isDropdownOpen && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsDropdownOpen(false)}
          />
        )}

        {/* Category Stats */}
        <div className="mb-12 text-center text-sm text-gray-500 font-body">
          Showing {filtered.length} product{filtered.length !== 1 ? 's' : ''} {selectedCategory !== 'all' && `in ${getCategoryLabel(selectedCategory)}`}
        </div>

        {/* Product Display */}
        {filtered.length > 0 ? (
          <div>
            {selectedCategory === 'all' ? (
              // Show all categories in sections
              <div className="space-y-16">
                {categoryOrder.map(cat => {
                  const items = grouped[cat];
                  if (!items || items.length === 0) return null;

                  const meta = categoryMeta[cat];
                  const label = getCategoryLabel(cat);

                  return (
                    <section key={cat} id={cat} className="scroll-mt-24">
                      {/* Category Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${meta.gradient} flex items-center justify-center text-white shadow-lg flex-shrink-0`}>
                          {meta.icon}
                        </div>
                        <div className="flex-grow">
                          <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900">{label}</h2>
                        </div>
                        <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-semibold font-body">
                          {items.length} Product{items.length > 1 ? 's' : ''}
                        </div>
                      </div>

                      {/* Divider */}
                      <div className={`h-1 w-full rounded-full bg-gradient-to-r ${meta.gradient} opacity-20 mb-8`} />

                      {/* Product Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {items.map(product => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            onViewDetails={handleViewDetails}
                          />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            ) : (
              // Show only selected category
              <div>
                {categoryOrder.map(cat => {
                  if (cat !== selectedCategory) return null;
                  const items = grouped[cat];
                  if (!items || items.length === 0) return null;

                  const meta = categoryMeta[cat];
                  const label = getCategoryLabel(cat);

                  return (
                    <section key={cat}>
                      {/* Category Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${meta.gradient} flex items-center justify-center text-white shadow-lg flex-shrink-0`}>
                          {meta.icon}
                        </div>
                        <div className="flex-grow">
                          <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900">{label}</h2>
                        </div>
                        <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-semibold font-body">
                          {items.length} Product{items.length > 1 ? 's' : ''}
                        </div>
                      </div>

                      {/* Divider */}
                      <div className={`h-1 w-full rounded-full bg-gradient-to-r ${meta.gradient} opacity-20 mb-8`} />

                      {/* Product Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {items.map(product => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            onViewDetails={handleViewDetails}
                          />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-24 text-gray-400 font-body">
            <div className="text-5xl mb-4">🌿</div>
            <p>No products found matching your search.</p>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <ProductDetailModal product={selectedProduct} isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
};

export default Products;
