import React, { useState, useEffect } from 'react';
import { Clock, Tag, ArrowRight, Search, BookOpen, TrendingUp, Leaf, Bug, Cloud, Star } from 'lucide-react';

type BlogCategory = 'all' | 'tips' | 'crop' | 'products' | 'pest' | 'seasonal';

interface BlogPost {
  id: number;
  category: BlogCategory;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
  featured?: boolean;
  tags: string[];
}

const posts: BlogPost[] = [
  {
    id: 1,
    category: 'tips',
    title: 'Summer Crop Management — 10 Key Tips for Hot Weather',
    excerpt: 'Summer heat stresses crops severely. Learn how to use PGRs like Vigor and Sanjeevani to improve stress tolerance and maintain yield during peak summer months.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
    date: 'June 10, 2024',
    readTime: '5 min read',
    author: 'Agri Team',
    featured: true,
    tags: ['Summer', 'PGR', 'Stress Management'],
  },
  {
    id: 2,
    category: 'crop',
    title: 'Cotton Crop Protection: Complete Season Guide',
    excerpt: 'From sowing to harvesting, discover the complete crop protection calendar for cotton — including the right agrochemicals at each growth stage.',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80',
    date: 'May 22, 2024',
    readTime: '8 min read',
    author: 'R&D Division',
    tags: ['Cotton', 'Crop Calendar', 'Protection'],
  },
  {
    id: 3,
    category: 'products',
    title: 'Introducing Eagle — Next-Gen Insecticide for Sucking Pests',
    excerpt: 'Our latest Imidacloprid-based insecticide Eagle brings dual-mode action for fast knockdown of whitefly, aphids, and thrips on all major crops.',
    image: 'https://www.sattvakrushirasayan.com/_next/static/media/eagle.4d9359b2.jpeg',
    date: 'May 5, 2024',
    readTime: '4 min read',
    author: 'Product Team',
    tags: ['Eagle', 'Insecticide', 'New Product'],
  },
  {
    id: 4,
    category: 'pest',
    title: 'Whitefly Outbreak Control — A Practical Field Guide',
    excerpt: 'Whitefly is one of the most damaging pests for vegetable and cotton crops. A proven integrated pest management approach using Eagle and Emasil.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
    date: 'Apr 18, 2024',
    readTime: '6 min read',
    author: 'Field Advisory Team',
    tags: ['Whitefly', 'IPM', 'Vegetables'],
  },
  {
    id: 5,
    category: 'seasonal',
    title: 'Kharif Season 2024 — Pre-Sowing Soil Preparation Guide',
    excerpt: 'Before the monsoon arrives, prepare your soil with Sattva Zyme enzyme conditioner and Proton Gold micronutrients for maximum kharif yield.',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80',
    date: 'Apr 1, 2024',
    readTime: '7 min read',
    author: 'Agri Team',
    tags: ['Kharif', 'Soil Health', 'Pre-sowing'],
  },
  {
    id: 6,
    category: 'crop',
    title: 'Wheat Weed Management — S-Weeder Application Timing',
    excerpt: 'Timing is critical for herbicide application in wheat. Learn the optimal window for S-Weeder application and how to maximize its selective weed control.',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80',
    date: 'Mar 15, 2024',
    readTime: '5 min read',
    author: 'R&D Division',
    tags: ['Wheat', 'Herbicide', 'S-Weeder'],
  },
  {
    id: 7,
    category: 'tips',
    title: 'Maximizing Mango Yield with Zoom Flower PGR',
    excerpt: 'Mango farmers across Gujarat have seen 30-40% higher fruit set using Zoom Flower. Understand the science behind NAA and how to apply it correctly.',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80',
    date: 'Mar 1, 2024',
    readTime: '4 min read',
    author: 'Product Team',
    tags: ['Mango', 'Zoom Flower', 'Fruit Set'],
  },
  {
    id: 8,
    category: 'seasonal',
    title: 'Rabi Crop Care — Winter Fungal Disease Prevention',
    excerpt: 'Cold, humid winters create the perfect environment for fungal diseases. Learn how Venus fungicide protects wheat, potato, and vegetables through the rabi season.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',
    date: 'Feb 10, 2024',
    readTime: '6 min read',
    author: 'Agri Team',
    tags: ['Rabi', 'Fungicide', 'Venus'],
  },
];

const filterTabs: { id: BlogCategory; label: string; icon: React.ReactNode }[] = [
  { id: 'all', label: 'All Articles', icon: <BookOpen size={15} /> },
  { id: 'tips', label: 'Farming Tips', icon: <Leaf size={15} /> },
  { id: 'crop', label: 'Crop Protection', icon: <TrendingUp size={15} /> },
  { id: 'products', label: 'New Products', icon: <Star size={15} /> },
  { id: 'pest', label: 'Pest Control', icon: <Bug size={15} /> },
  { id: 'seasonal', label: 'Seasonal Guide', icon: <Cloud size={15} /> },
];

const Blog: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<BlogCategory>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.animate-on-scroll').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [activeFilter]);

  const filtered = posts.filter(p => {
    const matchCat = activeFilter === 'all' || p.category === activeFilter;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  const featured = posts.find(p => p.featured);
  const rest = filtered.filter(p => !p.featured || activeFilter !== 'all' || search.length > 0);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-950 to-green-800 py-20 mb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-lime-400 text-sm font-body font-medium uppercase tracking-wider">Knowledge Center</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mt-3 mb-5">Blog &amp; Farming Insights</h1>
          <p className="text-green-200 font-body text-lg max-w-2xl mx-auto">
            Expert farming tips, crop protection guides, pest management strategies, and seasonal advice from our agricultural experts.
          </p>
          <div className="mt-8 max-w-md mx-auto relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles, crops, products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-full text-sm font-body bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-green-300 focus:outline-none focus:ring-2 focus:ring-lime-400"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {filterTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-body font-medium transition-all duration-200 ${
                activeFilter === tab.id
                  ? 'bg-green-700 text-white shadow-lg shadow-green-200'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-green-300 hover:text-green-700'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Featured Article */}
        {featured && activeFilter === 'all' && !search && (
          <div className="animate-on-scroll mb-16 group cursor-pointer">
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 lg:flex">
              <div className="lg:w-1/2 h-72 lg:h-auto overflow-hidden relative">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-lime-500 text-green-950 text-xs font-bold px-3 py-1.5 rounded-full">
                  Featured
                </div>
              </div>
              <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4 flex-wrap">
                  <span className="bg-green-100 text-green-700 text-xs font-body font-semibold px-3 py-1 rounded-full capitalize">
                    {featured.category}
                  </span>
                  {featured.tags.map(t => (
                    <span key={t} className="text-gray-400 text-xs font-body"># {t}</span>
                  ))}
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  {featured.title}
                </h2>
                <p className="text-gray-500 font-body text-sm leading-relaxed mb-6">{featured.excerpt}</p>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4 text-xs text-gray-400 font-body">
                    <span className="flex items-center gap-1"><Clock size={12} /> {featured.readTime}</span>
                    <span>{featured.date}</span>
                    <span>By {featured.author}</span>
                  </div>
                  <button className="inline-flex items-center gap-2 bg-green-700 text-white px-5 py-2.5 rounded-full text-sm font-body font-medium hover:bg-green-600 transition-colors">
                    Read Article <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Article Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(activeFilter === 'all' && !search ? rest : filtered).map((post, i) => (
              <article
                key={post.id}
                className="animate-on-scroll bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
                style={{ transitionDelay: `${i * 0.05}s` }}
              >
                <div className="h-52 overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-sm text-green-700 text-xs font-body font-semibold px-2.5 py-1 rounded-full capitalize">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3 text-xs text-gray-400 font-body flex-wrap">
                    <span className="flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-gray-900 mb-3 leading-snug line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 font-body text-sm leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.tags.slice(0, 3).map(t => (
                      <span key={t} className="flex items-center gap-1 text-xs text-lime-700 bg-lime-50 px-2 py-0.5 rounded-full font-body">
                        <Tag size={9} /> {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 font-body">By {post.author}</span>
                    <button className="text-green-700 text-sm font-body font-medium inline-flex items-center gap-1 hover:gap-2 transition-all hover:text-green-600">
                      Read More <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-gray-400 font-body">
            <div className="text-5xl mb-4">📰</div>
            <p>No articles found. Try a different search or category.</p>
          </div>
        )}

        {/* Newsletter */}
        <div className="mt-20 bg-gradient-to-r from-green-700 to-green-800 rounded-3xl p-10 md:p-14 text-center">
          <div className="max-w-2xl mx-auto">
            <span className="text-lime-400 text-sm font-body font-medium uppercase tracking-wider">Stay Updated</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-3 mb-4">
              Get Farming Tips in Your Inbox
            </h2>
            <p className="text-green-200 font-body mb-8">
              Subscribe to receive the latest farming advice, seasonal crop guides, and product updates directly from our agri-experts.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3.5 rounded-full text-sm font-body bg-white focus:outline-none focus:ring-2 focus:ring-lime-400"
              />
              <button className="bg-lime-500 hover:bg-lime-400 text-green-950 px-6 py-3.5 rounded-full font-body font-semibold text-sm transition-all hover:shadow-lg whitespace-nowrap">
                Subscribe
              </button>
            </div>
            <p className="text-green-300 text-xs font-body mt-4">
              No spam. Unsubscribe anytime. 500+ farmers already subscribed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
