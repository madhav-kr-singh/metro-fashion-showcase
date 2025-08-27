import React, { useEffect, useRef } from 'react';

interface Brand {
  name: string;
  logo: string;
  color: string;
}

const brands: Brand[] = [
  { name: "METRO", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Metro_AG_logo_2018.svg/2560px-Metro_AG_logo_2018.svg.png", color: "bg-gradient-to-r from-blue-500 to-blue-600" },
  { name: "Nike", logo: "https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png", color: "bg-gradient-to-r from-orange-500 to-red-500" },
  { name: "Adidas", logo: "https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png", color: "bg-gradient-to-r from-slate-800 to-slate-900" },
  { name: "Crocs", logo: "https://logos-world.net/wp-content/uploads/2020/11/Crocs-Logo.png", color: "bg-gradient-to-r from-yellow-400 to-orange-400" },
  { name: "Puma", logo: "https://logos-world.net/wp-content/uploads/2020/04/Puma-Logo.png", color: "bg-gradient-to-r from-slate-700 to-slate-800" },
  { name: "Fila", logo: "https://logos-world.net/wp-content/uploads/2021/03/Fila-Logo.png", color: "bg-gradient-to-r from-red-500 to-red-600" },
  { name: "Reebok", logo: "https://logos-world.net/wp-content/uploads/2020/04/Reebok-Logo.png", color: "bg-gradient-to-r from-red-600 to-orange-500" },
  { name: "Skechers", logo: "https://logos-world.net/wp-content/uploads/2021/02/Skechers-Logo.png", color: "bg-gradient-to-r from-blue-600 to-indigo-600" },
  { name: "New Balance", logo: "https://logos-world.net/wp-content/uploads/2020/04/New-Balance-Logo.png", color: "bg-gradient-to-r from-gray-700 to-gray-800" },
  { name: "Converse", logo: "https://logos-world.net/wp-content/uploads/2020/04/Converse-Logo.png", color: "bg-gradient-to-r from-red-500 to-red-700" },
  { name: "Bata", logo: "https://e7.pngegg.com/pngimages/607/248/png-clipart-logo-brand-font-product-bata-shoes-text-logo.png", color: "bg-gradient-to-r from-green-500 to-green-600" },
  { name: "Woodland", logo: "https://www.woodlandworldwide.com/on/demandware.static/-/Sites-woodland-master/default/dw3c2b3c32/images/logo.png", color: "bg-gradient-to-r from-amber-600 to-orange-600" },
  { name: "Zara", logo: "https://logos-world.net/wp-content/uploads/2020/05/Zara-Logo.png", color: "bg-gradient-to-r from-black to-gray-800" },
  { name: "H&M", logo: "https://logos-world.net/wp-content/uploads/2020/04/HM-Logo.png", color: "bg-gradient-to-r from-red-500 to-pink-500" },
  { name: "Uniqlo", logo: "https://logos-world.net/wp-content/uploads/2020/04/Uniqlo-Logo.png", color: "bg-gradient-to-r from-red-600 to-red-700" }
];

const BrandMarquee: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marqueeElement = marqueeRef.current;
    if (!marqueeElement) return;

    // Set CSS custom property for animation duration based on number of brands
    const brandCount = brands.length;
    marqueeElement.style.setProperty('--brand-count', brandCount.toString());
  }, []);

  return (
    <section className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Shop by Brands
          </h2>
          <p className="text-gray-600 text-lg">
            Discover your favorite footwear and fashion brands
          </p>
        </div>

        {/* Marquee Container */}
        <div 
          ref={marqueeRef}
          className="relative overflow-hidden bg-white rounded-3xl shadow-lg p-6"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)'
          }}
        >
          {/* Marquee Content */}
          <div className="marquee-track flex space-x-8 animate-marquee">
            {/* First set of brands */}
            {brands.map((brand, index) => (
              <div
                key={`first-${index}`}
                className="brand-container flex-shrink-0"
              >
                <a
                  href={`/brands/${brand.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block group"
                >
                  <div 
                    className={`${brand.color} rounded-2xl p-6 lg:p-8 text-center hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-105 h-20 lg:h-24 w-32 lg:w-40 flex items-center justify-center relative overflow-hidden cursor-pointer`}
                  >
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl"></div>
                    
                    {/* Brand logo image */}
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="max-h-12 object-contain filter brightness-0 invert"
                        onError={(e) => {
                          // Fallback to text if image fails to load
                          e.currentTarget.style.display = 'none';
                          const fallback = document.createElement('span');
                          fallback.className = 'font-bold text-sm lg:text-base text-white relative z-10 group-hover:scale-110 transition-transform duration-300 tracking-wide';
                          fallback.textContent = brand.name;
                          e.currentTarget.parentNode.appendChild(fallback);
                        }}
                      />
                    </div>
                  </div>
                </a>
              </div>
            ))}
            
            {/* Duplicate set for seamless loop */}
            {brands.map((brand, index) => (
              <div
                key={`duplicate-${index}`}
                className="brand-container flex-shrink-0"
              >
                <a
                  href={`/brands/${brand.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block group"
                >
                  <div 
                    className={`${brand.color} rounded-2xl p-6 lg:p-8 text-center hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-105 h-20 lg:h-24 w-32 lg:w-40 flex items-center justify-center relative overflow-hidden cursor-pointer`}
                  >
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl"></div>
                    
                    {/* Brand logo image */}
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="max-h-12 object-contain filter brightness-0 invert"
                        onError={(e) => {
                          // Fallback to text if image fails to load
                          e.currentTarget.style.display = 'none';
                          const fallback = document.createElement('span');
                          fallback.className = 'font-bold text-sm lg:text-base text-white relative z-10 group-hover:scale-110 transition-transform duration-300 tracking-wide';
                          fallback.textContent = brand.name;
                          e.currentTarget.parentNode.appendChild(fallback);
                        }}
                      />
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Optional: Pause on hover indicator */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">
            Hover over brands to pause scrolling
          </p>
        </div>
      </div>

      <style >{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 10s linear infinite;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .animate-marquee {
            animation-duration: 10s;
          }
        }

        @media (max-width: 480px) {
          .animate-marquee {
            animation-duration: 4s;
          }
        }
      `}</style>
    </section>
  );
};

export default BrandMarquee;