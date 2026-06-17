import React, { useState, useEffect } from 'react';
import { X, Play, Camera, Factory, Leaf, CalendarDays, ChevronRight } from 'lucide-react';

type GalleryCategory = 'all' | 'products' | 'factory' | 'farm' | 'events' | 'videos';

interface GalleryItem {
  id: number;
  category: GalleryCategory;
  type: 'image' | 'video';
  src: string;
  thumb: string;
  title: string;
  date: string;
  videoId?: string;
}

const galleryItems: GalleryItem[] = [
  { id: 7, category: 'farm', type: 'image', src: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&q=80', title: 'Wheat Farm Demonstration', date: 'Apr 2024' },
  { id: 8, category: 'farm', type: 'image', src: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80', title: 'Cotton Crop Advisory', date: 'Apr 2024' },
  { id: 9, category: 'farm', type: 'image', src: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400&q=80', title: 'Vegetable Farm Visit', date: 'May 2024' },
  { id: 10, category: 'farm', type: 'image', src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80', title: 'Rice Field Treatment', date: 'May 2024' },
  { id: 11, category: 'factory', type: 'image', src: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400&q=80', title: 'Manufacturing Unit', date: 'Jun 2024' },
  { id: 12, category: 'factory', type: 'image', src: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=400&q=80', title: 'Quality Testing Lab', date: 'Jun 2024' },
  { id: 13, category: 'events', type: 'image', src: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80', title: 'Krishi Mela 2024', date: 'Jul 2024' },
  { id: 14, category: 'events', type: 'image', src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80', title: 'Farmer Training Program', date: 'Aug 2024' },
  { id: 15, category: 'videos', type: 'video', src: '', thumb: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&q=80', title: 'Product Demo — Vigor', date: 'Sep 2024', videoId: 'dQw4w9WgXcQ' },
  { id: 16, category: 'videos', type: 'video', src: '', thumb: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&q=80', title: 'Farm Results — Eagle', date: 'Oct 2024', videoId: 'dQw4w9WgXcQ' },
];

const filterTabs: { id: GalleryCategory; label: string; icon: React.ReactNode }[] = [
  { id: 'all', label: 'All', icon: <Camera size={16} /> },
  { id: 'factory', label: 'Factory', icon: <Factory size={16} /> },
  { id: 'farm', label: 'Farm Demos', icon: <Leaf size={16} /> },
  { id: 'events', label: 'Events', icon: <CalendarDays size={16} /> },
  { id: 'videos', label: 'Videos', icon: <Play size={16} /> },
];

const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered = activeFilter === 'all' ? galleryItems : galleryItems.filter(i => i.category === activeFilter);

  const openLightbox = (item: GalleryItem, index: number) => {
    setLightbox(item);
    setLightboxIndex(index);
  };

  const closeLightbox = () => setLightbox(null);

  const prev = () => {
    const newIdx = (lightboxIndex - 1 + filtered.length) % filtered.length;
    setLightbox(filtered[newIdx]);
    setLightboxIndex(newIdx);
  };

  const next = () => {
    const newIdx = (lightboxIndex + 1) % filtered.length;
    setLightbox(filtered[newIdx]);
    setLightboxIndex(newIdx);
  };

  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: 0.1 });
    document.querySelectorAll('.animate-on-scroll').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [filtered]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!lightbox) return;
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox, lightboxIndex, filtered]);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-950 to-green-800 py-20 mb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-lime-400 text-sm font-body font-medium uppercase tracking-wider">Visual Journey</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mt-3 mb-5">Our Gallery</h1>
          <p className="text-green-200 font-body text-lg max-w-2xl mx-auto">
            Explore our products, manufacturing facility, farm demonstrations, and events through our photo and video gallery.
          </p>
          <div className="flex justify-center gap-6 mt-8 flex-wrap">
            {[['🖼️', '100+', 'Photos'], ['🎬', '20+', 'Videos'], ['🌾', '50+', 'Farm Demos']].map(([icon, val, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl">{icon}</div>
                <div className="font-display text-xl font-bold text-lime-400">{val}</div>
                <div className="text-green-300 text-xs font-body">{label}</div>
              </div>
            ))}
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
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeFilter === tab.id ? 'bg-white/20' : 'bg-gray-100'}`}>
                {tab.id === 'all' ? galleryItems.length : galleryItems.filter(i => i.category === tab.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {filtered.map((item, index) => (
            <div
              key={item.id}
              className="animate-on-scroll break-inside-avoid cursor-pointer group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              onClick={() => openLightbox(item, index)}
            >
              <img
                src={item.thumb}
                alt={item.title}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-body font-medium text-sm">{item.title}</p>
                  <p className="text-green-300 text-xs font-body mt-0.5">{item.date}</p>
                </div>
              </div>
              {/* Video play button */}
              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Play size={22} className="text-green-700 ml-1" fill="currentColor" />
                  </div>
                </div>
              )}
              {/* Category badge */}
              <div className="absolute top-3 left-3">
                <span className="bg-white/90 backdrop-blur-sm text-green-700 text-xs font-body font-semibold px-2.5 py-1 rounded-full capitalize">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24 text-gray-400 font-body">
            <div className="text-5xl mb-4">🖼️</div>
            <p>No items in this category yet.</p>
          </div>
        )}

        {/* CTA */}
        <div className="mt-20 text-center bg-gradient-to-r from-green-700 to-green-800 rounded-3xl p-12">
          <h2 className="font-display text-3xl font-bold text-white mb-4">Want to See More?</h2>
          <p className="text-green-200 font-body mb-8 max-w-xl mx-auto">
            Follow us on social media for daily updates on our products, farm demos, and farmer success stories.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              { label: 'Instagram', href: 'https://instagram.com', color: 'bg-gradient-to-r from-pink-500 to-rose-500' },
              { label: 'YouTube', href: 'https://youtube.com', color: 'bg-red-600' },
              { label: 'Facebook', href: 'https://facebook.com', color: 'bg-blue-600' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className={`${s.color} text-white px-6 py-2.5 rounded-full font-body font-semibold text-sm hover:opacity-90 transition-all hover:shadow-lg`}>
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4" onClick={closeLightbox}>
          <button onClick={closeLightbox} className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10">
            <X size={20} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10 rotate-180">
            <ChevronRight size={20} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10">
            <ChevronRight size={20} />
          </button>

          <div className="max-w-5xl w-full" onClick={e => e.stopPropagation()}>
            {lightbox.type === 'video' ? (
              <div className="aspect-video rounded-2xl overflow-hidden">
                <iframe
                  src={`https://www.youtube.com/embed/${lightbox.videoId}?autoplay=1`}
                  className="w-full h-full"
                  allow="autoplay; fullscreen"
                  title={lightbox.title}
                />
              </div>
            ) : (
              <img src={lightbox.src} alt={lightbox.title} className="max-h-[80vh] w-full object-contain rounded-2xl" />
            )}
            <div className="mt-4 text-center">
              <p className="text-white font-body font-medium">{lightbox.title}</p>
              <p className="text-gray-400 text-sm font-body mt-1">{lightbox.date} · {lightboxIndex + 1} / {filtered.length}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
