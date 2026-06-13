import React from 'react';
import { Globe } from 'lucide-react';

interface Country {
  name: string;
  flagUrl: string;
  code: string;
}

const ExportCountries: React.FC = () => {
  const countries: Country[] = [
    { name: 'Zambia', flagUrl: 'https://flagcdn.com/w640/zm.png', code: 'ZM' },
    { name: 'Uganda', flagUrl: 'https://flagcdn.com/w640/ug.png', code: 'UG' },
    { name: 'Kenya', flagUrl: 'https://flagcdn.com/w640/ke.png', code: 'KE' },
    { name: 'Tanzania', flagUrl: 'https://flagcdn.com/w640/tz.png', code: 'TZ' },
    { name: 'Mozambique', flagUrl: 'https://flagcdn.com/w640/mz.png', code: 'MZ' },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-lime-500/20 text-lime-600 border border-lime-300 px-4 py-1.5 rounded-full text-sm font-body mb-6">
            <Globe size={14} /> Global Reach
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Export <span className="text-green-700">Countries</span>
          </h2>
          <p className="text-gray-600 font-body max-w-2xl mx-auto">
            Sattva Krushi Rasayan products are trusted and exported to leading agricultural markets across Africa and beyond.
          </p>
        </div>

        {/* Countries Grid */}
        <div className="flex gap-4 md:gap-6 overflow-x-auto pb-2 justify-center flex-wrap">
          {countries.map(country => (
            <div
              key={country.code}
              className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-green-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer flex-shrink-0"
              style={{ width: '150px' }}
            >
              {/* Flag Image */}
              <div className="relative h-24 overflow-hidden bg-gray-100">
                <img
                  src={country.flagUrl}
                  alt={`${country.name} flag`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>

              {/* Country Info */}
              <div className="p-3 text-center">
                {/* Country Name */}
                <h3 className="font-display font-semibold text-gray-900 text-sm mb-1">
                  {country.name}
                </h3>

                {/* Country Code */}
                <p className="text-xs text-gray-500 font-body">{country.code}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-gray-200">
          {[
            { number: '8+', label: 'Countries' },
            { number: '500+', label: 'Farmers Served' },
            { number: '50+', label: 'Distributors' },
            { number: '10+', label: 'Years Exporting' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-3xl md:text-4xl font-bold text-green-700 mb-2">
                {stat.number}
              </div>
              <p className="text-gray-600 font-body text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 font-body mb-4">
            Interested in partnership or distribution?
          </p>
          <a
            href="mailto:info@sattvakrushirasayan.com"
            className="inline-flex items-center gap-2 bg-green-700 text-white px-8 py-3.5 rounded-full font-body font-medium hover:bg-green-600 transition-all hover:shadow-lg hover:shadow-green-200"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default ExportCountries;
