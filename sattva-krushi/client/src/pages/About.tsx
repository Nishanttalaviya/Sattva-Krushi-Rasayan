import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Target, Eye, Heart, ArrowRight, Globe, BookOpen, Users, Zap } from 'lucide-react';
import aboutWhoWeAre from '../assets/about_indian_farmer.png';

const About: React.FC = () => {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: 0.1 });
    document.querySelectorAll('.animate-on-scroll').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const team = [
    { name: 'Agricultural Division', desc: 'Expert agronomists developing cutting-edge crop protection formulations' },
    { name: 'Research & Development', desc: 'Continuous innovation in sustainable and effective agrochemical solutions' },
    { name: 'Farmer Support', desc: 'Dedicated team providing field advisory and technical assistance' },
    { name: 'Quality Control', desc: 'Rigorous testing ensuring every product meets highest efficacy standards' },
  ];

  return (
    <div className="pt-24 pb-20 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-950 to-green-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-lime-400 text-sm font-body font-medium uppercase tracking-wider">Our Story</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mt-2 mb-6">
              Rooted in Agriculture,<br />
              <em className="text-lime-400">Growing Together</em>
            </h1>
            <p className="text-green-200 font-body text-lg leading-relaxed">
              Sattva Krushi Rasayan has carved a niche in the agrochemical industry through its dedication to agricultural advancement and farmer prosperity.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: '500+', label: 'Satisfied Farmers', icon: '👨‍🌾' },
              { number: '50+', label: 'Distributors in India', icon: '🚚' },
              { number: '8+', label: 'Export Countries', icon: '🌍' },
              { number: '10+', label: 'Years of Experience', icon: '🏆' },
            ].map((stat, i) => (
              <div key={i} className="animate-on-scroll text-center" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="font-display text-3xl md:text-4xl font-bold text-green-700">{stat.number}</div>
                <p className="text-gray-600 text-sm font-body mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Target size={28} className="text-green-700" />, title: 'Our Mission', desc: 'To empower farmers through precision advisories, efficient supply chains, and direct procurement initiatives that ensure fair trade and maximize yields.' },
              { icon: <Eye size={28} className="text-green-700" />, title: 'Our Vision', desc: 'To build a thriving agricultural ecosystem that supports sustainability and fosters economic growth for farmers across India.' },
              { icon: <Heart size={28} className="text-green-700" />, title: 'Our Values', desc: 'Integrity, innovation, and farmer-first thinking guide every decision we make — from product development to market delivery.' },
            ].map((item, i) => (
              <div key={i} className="animate-on-scroll p-8 rounded-2xl bg-green-50 border border-green-100" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-5 shadow-sm">{item.icon}</div>
                <h3 className="font-display text-gray-900 font-semibold text-xl mb-3">{item.title}</h3>
                <p className="text-gray-600 font-body text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-on-scroll">
              <span className="text-lime-600 text-sm font-body font-medium uppercase tracking-wider">Who We Are</span>
              <h2 className="font-display text-4xl font-bold text-gray-900 mt-2 mb-6">Leading the Future of Agrochemicals</h2>
              <div className="space-y-4 text-gray-600 font-body text-sm leading-relaxed">
                <p>With an extensive portfolio of advanced fertilizers, pesticides, herbicides, fungicides, and plant growth regulators (PGRs), we prioritize product efficacy, quality, and farmer-centric solutions.</p>
                <p>Our focus on reducing post-harvest losses enables farmers to maximize their yields and profits. Through these efforts, we cultivate a thriving agricultural ecosystem that supports sustainability and fosters economic growth.</p>
                <p>Based in Surat, Gujarat, we serve farmers and distributors across India, backed by years of research and development in agrochemical formulations.</p>
              </div>
              <div className="grid grid-cols-2 gap-6 mt-8">
                {[['500+', 'Satisfied Farmers'], ['50+', 'Distributors'], ['14+', 'Products'], ['10+', 'Years Experience']].map(([val, label]) => (
                  <div key={label} className="bg-white p-4 rounded-xl border border-green-100">
                    <div className="font-display text-2xl font-bold text-green-700">{val}</div>
                    <div className="text-gray-500 text-xs font-body mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="animate-on-scroll">
              <img src={aboutWhoWeAre}
                   alt="About Sattva Krushi Rasayan" className="w-full h-[500px] object-cover rounded-2xl shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Product Pillars */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 animate-on-scroll">
            <span className="text-lime-600 text-sm font-body font-medium uppercase tracking-wider">Our Expertise</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">Product Categories</h2>
            <p className="text-gray-500 font-body max-w-2xl mx-auto">We excel across multiple domains of agrochemical solutions</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Herbicides', desc: 'Effective weed control solutions that protect crops without compromise', count: '2 Products', icon: '🌿' },
              { title: 'Fungicides', desc: 'Systemic and protective action against a broad spectrum of diseases', count: '1 Product', icon: '🧪' },
              { title: 'Insecticides', desc: 'Powerful pest control with dual-mode action for lasting protection', count: '2 Products', icon: '🐛' },
              { title: 'PGR', desc: 'Plant growth regulators for enhanced flowering and fruiting', count: '4 Products', icon: '🌱' },
              { title: 'Fertilizers', desc: 'Balanced macro and micro-nutrient formulations for superior nutrition', count: '5 Products', icon: '🌾' },
              { title: 'Biologicals', desc: 'Nature-inspired solutions for sustainable crop protection', count: 'Coming Soon', icon: '🍃' },
            ].map((cat, i) => (
              <div key={i} className="animate-on-scroll p-6 rounded-2xl bg-gradient-to-br from-green-50 to-lime-50 border border-green-100 hover:shadow-lg transition-all" style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="font-display text-lg font-bold text-gray-900 mb-2">{cat.title}</h3>
                <p className="text-gray-600 text-sm font-body mb-4">{cat.desc}</p>
                <div className="text-lime-600 font-semibold text-sm">{cat.count}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 animate-on-scroll">
            <span className="text-lime-600 text-sm font-body font-medium uppercase tracking-wider">Our Organization</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Divisions</h2>
            <p className="text-gray-500 font-body">Specialized teams working together for agricultural excellence</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {team.map((item, i) => (
              <div key={i} className="animate-on-scroll flex items-start gap-4 p-6 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-md transition-all" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Leaf size={18} className="text-green-700" />
                </div>
                <div>
                  <h3 className="font-display text-gray-900 font-semibold mb-2">{item.name}</h3>
                  <p className="text-gray-500 text-sm font-body">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Pages Quick Access */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 animate-on-scroll">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">Explore More</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: <Zap size={24} className="text-lime-500" />, title: 'Our Products', desc: 'Complete product portfolio', link: '/products' },
              { icon: <BookOpen size={24} className="text-lime-500" />, title: 'Brochure', desc: 'Download full brochure', link: '/brochure' },
              { icon: <Users size={24} className="text-lime-500" />, title: 'Get in Touch', desc: 'Connect with our team', link: '/contact' },
              { icon: <Globe size={24} className="text-lime-500" />, title: 'Global Reach', desc: 'We export worldwide', link: '/products' },
            ].map((item, i) => (
              <Link key={i} to={item.link} className="animate-on-scroll group p-6 rounded-2xl bg-gradient-to-br from-green-50 to-white border border-green-100 hover:border-green-300 hover:shadow-lg transition-all" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="group-hover:scale-110 transition-transform mb-4">{item.icon}</div>
                <h3 className="font-display font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm font-body mb-4">{item.desc}</p>
                <span className="text-lime-600 font-medium text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn More <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-r from-green-700 to-green-800">
        <div className="max-w-2xl mx-auto px-4 text-center animate-on-scroll">
          <h2 className="font-display text-3xl font-bold text-white mb-3">Stay Informed</h2>
          <p className="text-green-100 font-body mb-6">Get the latest updates on our products, farming tips, and industry news.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 font-body text-sm" />
            <button className="bg-lime-500 hover:bg-lime-400 text-green-950 px-6 py-3 rounded-lg font-semibold transition-all">
              Subscribe
            </button>
          </div>
          <p className="text-green-200 text-xs font-body mt-4">We respect your privacy. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">Partner with Us</h2>
          <p className="text-gray-600 font-body mb-8">Become a distributor or get personalized agricultural advisory for your farm.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-green-700 text-white px-8 py-3.5 rounded-full font-body font-medium hover:bg-green-600 transition-all hover:shadow-lg">
            Get In Touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
