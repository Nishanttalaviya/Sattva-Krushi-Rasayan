import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Leaf, TrendingUp, Users, Award, Phone, Star } from 'lucide-react';
import { products } from '../assets/data';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import ProductDetailModal from '../components/ProductDetailModal';
import ExportCountries from '../components/ExportCountries';
import logo from '../assets/logo.webp';

const stats = [
  { value: '500+', label: 'Satisfied Farmers' },
  { value: '50+', label: 'Distributors in India' },
  { value: '10+', label: 'Years of Experience' },
  { value: '14+', label: 'Hero Products' },
];

const services = [
  {
    icon: <TrendingUp className="text-green-700" size={28} />,
    title: 'Higher Yield',
    desc: 'Proven formulations that significantly increase harvest yields across all major crops.',
    img: 'https://www.sattvakrushirasayan.com/_next/static/media/higher_yield.faf19aeb.jpg',
  },
  {
    icon: <Leaf className="text-green-700" size={28} />,
    title: 'Organic Growth',
    desc: 'Sustainable solutions that increase organic matter and improve long-term soil health.',
    img: 'https://www.sattvakrushirasayan.com/_next/static/media/organic_matter.f80a0f81.jpg',
  },
  {
    icon: <Users className="text-green-700" size={28} />,
    title: 'Farm Consulting',
    desc: 'Expert on-site consulting services with precision advisories tailored to your needs.',
    img: 'https://www.sattvakrushirasayan.com/_next/static/media/counsultation.bb89c047.jpg',
  },
];

const Home: React.FC = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.animate-on-scroll').forEach(el => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  const heroProducts = products.slice(0, 6);

  return (
    <div className="overflow-hidden">
      {/* ══════════════ HERO ══════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-green-950">

        {/* ── Animated Video-Like Background ── */}
        <div className="absolute inset-0 z-0">
          {/* Ken Burns animated farm image */}
          <div
            className="hero-bg-animate absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1800&q=80')` }}
          />
          {/* Multi-layer gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-950/95 via-green-950/80 to-green-900/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-transparent to-green-950/40" />
          {/* Animated colour blobs */}
          <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-lime-500/10 blur-3xl" style={{ animation: 'float 8s ease-in-out infinite' }} />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-green-400/10 blur-3xl" style={{ animation: 'float 10s ease-in-out infinite 2s' }} />
        </div>

        {/* ── Floating Particles ── */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {[...Array(14)].map((_, i) => (
            <div
              key={i}
              className="particle absolute rounded-full"
              style={{
                width: `${4 + (i % 5) * 3}px`,
                height: `${4 + (i % 5) * 3}px`,
                left: `${6 + i * 6.5}%`,
                bottom: `${-10 + (i % 4) * 5}%`,
                background: i % 3 === 0 ? 'rgba(163,230,53,0.55)' : i % 3 === 1 ? 'rgba(74,222,128,0.4)' : 'rgba(255,255,255,0.25)',
                animationDuration: `${5 + (i % 5) * 2}s`,
                animationDelay: `${i * 0.4}s`,
              }}
            />
          ))}
        </div>

        {/* ── Main Content Grid ── */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-36">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT — Text content */}
            <div className="order-2 lg:order-1">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-lime-400/15 text-lime-300 border border-lime-400/25 px-4 py-1.5 rounded-full text-xs sm:text-sm font-body font-medium mb-6 backdrop-blur-sm">
                <Leaf size={13} />
                Advanced Agrochemical Solutions · Since 2014
              </div>

              {/* Headline */}
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold text-white leading-[1.1] mb-5">
                Empowering
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-green-300">
                  Farmers
                </span>
                for a Better
                <span className="relative">
                  {' '}Harvest
                  <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-lime-400 to-transparent rounded-full" />
                </span>
              </h1>

              <p className="text-green-200/90 text-base sm:text-lg font-body leading-relaxed mb-8 max-w-xl">
                We deliver precision advisories, advanced crop protection, and innovative agrochemical solutions that help farmers maximize yields while preserving our natural ecosystem.
              </p>

              {/* Star rating */}
              <div className="flex items-center gap-2 mb-8">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={15} className="text-lime-400 fill-lime-400" />)}
                </div>
                <span className="text-green-300 text-sm font-body">Trusted by 500+ farmers across India</span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3 sm:gap-4 mb-10">
                <Link to="/products"
                  className="inline-flex items-center gap-2 bg-lime-500 text-green-950 px-6 sm:px-8 py-3.5 rounded-full font-semibold font-body hover:bg-lime-400 transition-all hover:shadow-2xl hover:shadow-lime-500/30 text-sm sm:text-base">
                  Explore Products <ArrowRight size={17} />
                </Link>
                <a href="tel:+919898989898"
                  className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 sm:px-8 py-3.5 rounded-full font-medium font-body hover:bg-white/20 transition-all text-sm sm:text-base">
                  <Phone size={15} /> Contact Us
                </a>
              </div>

              {/* Mini stats row */}
              <div className="flex flex-wrap gap-6">
                {stats.map(s => (
                  <div key={s.label}>
                    <div className="font-display text-xl sm:text-2xl font-bold text-lime-400">{s.value}</div>
                    <div className="text-green-400/80 text-xs font-body">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — Company Logo + Animated Ring */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative flex items-center justify-center -translate-x-10 -translate-y-8">
                {/* Outer pulsing ring */}
                <div className="absolute w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full border-2 border-lime-400/20" style={{ animation: 'pulse-ring 3s ease-in-out infinite' }} />
                {/* Middle ring */}
                <div className="absolute w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full border border-lime-400/30" style={{ animation: 'pulse-ring 3s ease-in-out infinite 0.5s' }} />
                {/* Inner glowing circle */}
                <div className="absolute w-52 h-52 sm:w-60 sm:h-60 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-green-800/60 to-green-900/80 backdrop-blur-xl border border-white/10 shadow-2xl" />
                {/* Orbiting leaf dots */}
                {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                  <div
                    key={i}
                    className="absolute w-3 h-3 rounded-full bg-lime-400/70"
                    style={{
                      width: i % 2 === 0 ? '10px' : '6px',
                      height: i % 2 === 0 ? '10px' : '6px',
                      transform: `rotate(${deg}deg) translateX(140px) rotate(-${deg}deg)`,
                      animation: `float ${3 + i * 0.5}s ease-in-out infinite ${i * 0.3}s`,
                    }}
                  />
                ))}
                {/* Company Logo */}
                <img
                  src={logo}
                  alt="Sattva Krushi Rasayan Logo"
                  className="logo-glow relative z-10 w-44 h-44 sm:w-52 sm:h-52 md:w-64 md:h-64 object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom stats bar ── */}
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-white/5 backdrop-blur-md border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                { icon: '🌾', val: '500+', label: 'Satisfied Farmers' },
                { icon: '🚚', val: '50+', label: 'Distributors' },
                { icon: '🏆', val: '10+', label: 'Years Experience' },
                { icon: '🧪', val: '14+', label: 'Hero Products' },
              ].map(s => (
                <div key={s.label} className="flex items-center justify-center gap-2">
                  <span className="text-lg">{s.icon}</span>
                  <div>
                    <div className="font-display text-lg sm:text-2xl font-bold text-lime-400 leading-none">{s.val}</div>
                    <div className="text-green-300/80 text-xs font-body">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Shield size={24} className="text-green-700" />, title: 'Sustainable Agriculture', desc: 'Our commitment to sustainable practices enhances crop production while supporting rural communities and preserving natural ecosystems.' },
              { icon: <Award size={24} className="text-green-700" />, title: 'Quality Assured', desc: 'Every product is formulated with cutting-edge technology, ensuring efficacy and safety standards that farmers can trust.' },
              { icon: <Users size={24} className="text-green-700" />, title: 'Farmer-Centric', desc: 'We prioritize farmer prosperity through precision advisories and direct procurement initiatives that ensure fair trade practices.' },
            ].map((feature, i) => (
              <div key={i} className="animate-on-scroll p-8 rounded-2xl border border-green-100 hover:border-green-300 hover:shadow-lg transition-all group" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-green-100 transition-colors">{feature.icon}</div>
                <h3 className="font-display text-gray-900 font-semibold text-xl mb-3">{feature.title}</h3>
                <p className="text-gray-500 font-body text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HERO PRODUCTS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 animate-on-scroll">
            <span className="text-lime-600 text-sm font-body font-medium uppercase tracking-wider">Our Portfolio</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">Hero Products</h2>
            <p className="text-gray-500 font-body max-w-2xl mx-auto">Trusted by thousands of farmers across India for superior crop protection and yield enhancement.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {heroProducts.map((product, i) => (
              <div key={product.id} className="animate-on-scroll" style={{ transitionDelay: `${i * 0.08}s` }}>
                <ProductCard product={product} onViewDetails={handleViewDetails} />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products" className="inline-flex items-center gap-2 bg-green-700 text-white px-8 py-3.5 rounded-full font-body font-medium hover:bg-green-600 transition-all hover:shadow-lg hover:shadow-green-200">
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-on-scroll">
              <span className="text-lime-600 text-sm font-body font-medium uppercase tracking-wider">Why Choose Us</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">Farming with passion,<br /><em>feeding with purpose</em></h2>
              <p className="text-gray-500 font-body leading-relaxed mb-8">
                Our mission is simple: we're passionate about farming and believe in feeding the world with purpose. With our deep-rooted love for the land and a commitment to ethical and sustainable farming practices, we aim to provide tools that empower farmers to feed communities with safe, nutritious, and abundant produce.
              </p>
              <ul className="space-y-4 mb-8">
                {['Innovative formulations backed by research', 'Farmer-first approach in all decisions', 'Proven results across 50+ distributors nationwide', 'Committed to ecological balance and sustainability'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-gray-700 font-body text-sm">
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-green-600"></div>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="inline-flex items-center gap-2 text-green-700 font-medium font-body hover:text-green-600 transition-colors">
                Learn More About Us <ArrowRight size={16} />
              </Link>
            </div>
            <div className="animate-on-scroll relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://www.sattvakrushirasayan.com/_next/static/media/why_choose_us.f80ef1e4.jpg"
                  alt="Farming with passion"
                  className="w-full h-[480px] object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-green-700 text-white p-6 rounded-2xl shadow-xl">
                <div className="font-display text-3xl font-bold">10+</div>
                <div className="text-green-200 text-sm font-body mt-1">Years serving<br />Indian farmers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 bg-green-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 animate-on-scroll">
            <span className="text-lime-400 text-sm font-body font-medium uppercase tracking-wider">What We Do</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-2 mb-4">Our Services</h2>
            <p className="text-green-300 font-body max-w-xl mx-auto">Nourishing the world from seed to table</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div key={i} className="animate-on-scroll group relative overflow-hidden rounded-2xl" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="h-64 overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-green-950/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      {service.icon}
                    </div>
                    <h3 className="font-display text-white font-semibold text-xl">{service.title}</h3>
                  </div>
                  <p className="text-green-200 text-sm font-body leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPORT COUNTRIES */}
      <ExportCountries />

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-700 to-green-800">
        <div className="max-w-4xl mx-auto px-4 text-center animate-on-scroll">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">Ready to Transform<br />Your Farm?</h2>
          <p className="text-green-100 font-body text-lg mb-10 max-w-2xl mx-auto">
            Connect with our agricultural experts today and discover how Sattva Krushi Rasayan can help maximize your yields.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/products"
              className="inline-flex items-center gap-2 bg-lime-500 hover:bg-lime-400 text-green-950 px-8 py-3.5 rounded-full font-semibold font-body transition-all duration-300 hover:shadow-lg hover:shadow-lime-500/30">
              Explore Products <ArrowRight size={17} />
            </Link>
            <a href="tel:+919824900081"
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-3.5 rounded-full font-semibold font-body hover:bg-white/30 transition-all duration-300">
              <Phone size={17} /> Contact Us
            </a>
          </div>
        </div>
      </section>
      {/* Product Detail Modal */}
      <ProductDetailModal product={selectedProduct} isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
};

export default Home;
