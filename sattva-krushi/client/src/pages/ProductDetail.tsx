import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Leaf, Phone } from 'lucide-react';
import { products } from '../assets/data';

const categoryColors: Record<string, string> = {
  herbicide: 'bg-amber-100 text-amber-800',
  fungicide: 'bg-purple-100 text-purple-800',
  insecticide: 'bg-red-100 text-red-800',
  pgr: 'bg-green-100 text-green-800',
  fertilizer: 'bg-blue-100 text-blue-800',
};

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  if (!product) return (
    <div className="pt-24 min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">🌱</div>
        <h2 className="font-display text-2xl text-gray-700 mb-4">Product not found</h2>
        <Link to="/products" className="text-green-700 font-body hover:underline">Back to Products</Link>
      </div>
    </div>
  );

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/products" className="inline-flex items-center gap-2 text-gray-500 hover:text-green-700 font-body text-sm mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Products
        </Link>

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="h-80 lg:h-auto bg-gray-100 relative">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4">
                <span className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${categoryColors[product.category]}`}>{product.category}</span>
              </div>
            </div>
            <div className="p-8 lg:p-12">
              <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              <p className="text-gray-600 font-body leading-relaxed mb-8">{product.description}</p>

              <div className="mb-8">
                <h3 className="font-display text-gray-900 font-semibold text-lg mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {product.features.map(feature => (
                    <li key={feature} className="flex items-center gap-3 text-gray-700 font-body text-sm">
                      <CheckCircle size={16} className="text-green-600 flex-shrink-0" />{feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="font-display text-gray-900 font-semibold text-lg mb-4">Suitable Crops</h3>
                <div className="flex flex-wrap gap-2">
                  {product.crops.map(crop => (
                    <span key={crop} className="inline-flex items-center gap-1.5 text-sm text-green-700 bg-green-50 border border-green-200 px-3 py-1 rounded-full font-body">
                      <Leaf size={12} />{crop}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-full font-body font-medium hover:bg-green-600 transition-all">
                  <Phone size={16} /> Enquire Now
                </Link>
                <a href="https://drive.google.com/file/d/12Tf0D8wqlZLmmFAY5J32P8Ui_X_a_Bj8/view" target="_blank" rel="noopener noreferrer"
                   className="border border-green-700 text-green-700 px-6 py-3 rounded-full font-body font-medium hover:bg-green-50 transition-all">
                  Download Brochure
                </a>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map(p => (
                <Link key={p.id} to={`/products/${p.id}`} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                  <div className="h-40 overflow-hidden">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-gray-900 font-semibold">{p.name}</h3>
                    <p className="text-gray-500 text-sm font-body mt-1 line-clamp-2">{p.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
