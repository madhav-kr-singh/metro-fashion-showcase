import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const brands = [
  { name: "METRO", logo: "METRO", color: "bg-gradient-to-r from-blue-500 to-blue-600" },
  { name: "Nike", logo: "NIKE", color: "bg-gradient-to-r from-orange-500 to-red-500" },
  { name: "Adidas", logo: "ADIDAS", color: "bg-gradient-to-r from-slate-800 to-slate-900" },
  { name: "Crocs", logo: "CROCS", color: "bg-gradient-to-r from-yellow-400 to-orange-400" },
  { name: "Puma", logo: "PUMA", color: "bg-gradient-to-r from-slate-700 to-slate-800" },
  { name: "Fila", logo: "FILA", color: "bg-gradient-to-r from-red-500 to-red-600" },
  { name: "Reebok", logo: "REEBOK", color: "bg-gradient-to-r from-red-600 to-orange-500" },
  { name: "Skechers", logo: "SKECHERS", color: "bg-gradient-to-r from-blue-600 to-indigo-600" },
  { name: "New Balance", logo: "NEW BALANCE", color: "bg-gradient-to-r from-gray-700 to-gray-800" },
  { name: "Converse", logo: "CONVERSE", color: "bg-gradient-to-r from-red-500 to-red-700" },
  { name: "Bata", logo: "BATA", color: "bg-gradient-to-r from-green-500 to-green-600" },
  { name: "Woodland", logo: "WOODLAND", color: "bg-gradient-to-r from-amber-600 to-orange-600" }
];

const BrandScroller = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const brandsPerView = 6;
  const maxIndex = Math.max(0, brands.length - brandsPerView);
  const [isAutoplay, setIsAutoplay] = useState(true);

  // Auto-scroll functionality
  useEffect(() => {
    if (!isAutoplay) return;
    
    const interval = setInterval(() => {
      setCurrentIndex(prev => {
        if (prev >= maxIndex) return 0;
        return prev + 1;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoplay, maxIndex]);

  const scrollLeft = () => {
    setCurrentIndex(Math.max(0, currentIndex - 1));
    setIsAutoplay(false);
  };

  const scrollRight = () => {
    setCurrentIndex(Math.min(maxIndex, currentIndex + 1));
    setIsAutoplay(false);
  };

  return (
    <section className="py-16 lg:py-20">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Shop by Brands
          </h2>
          <p className="text-muted-foreground">
            Discover your favorite footwear brands
          </p>
        </div>

        <div className="relative">
          {/* Navigation Buttons */}
          <div className="hidden lg:block">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollLeft}
              disabled={currentIndex === 0}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 bg-background shadow-medium"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollRight}
              disabled={currentIndex >= maxIndex}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 bg-background shadow-medium"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Brands Container */}
          <div 
            className="overflow-hidden"
            onMouseEnter={() => setIsAutoplay(false)}
            onMouseLeave={() => setIsAutoplay(true)}
          >
            <div
              className="flex transition-transform duration-700 ease-in-out lg:grid lg:grid-cols-6 lg:gap-6 lg:transform-none gap-4"
              style={{
                transform: `translateX(-${currentIndex * (100 / brandsPerView)}%)`,
              }}
            >
              {brands.map((brand, index) => (
                <a
                  key={index}
                  href={`/brands/${brand.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="flex-shrink-0 w-32 lg:w-auto group"
                >
                  <div className={`${brand.color} rounded-2xl p-6 lg:p-8 text-center hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-105 h-24 lg:h-28 flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <span className="font-bold text-lg lg:text-xl text-white relative z-10 group-hover:scale-110 transition-transform duration-300">
                      {brand.logo}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Mobile Scroll Indicators */}
          <div className="lg:hidden flex justify-center mt-6 space-x-2">
            {Array.from({ length: Math.ceil(brands.length / 2) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index * 2)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  Math.floor(currentIndex / 2) === index
                    ? "bg-accent"
                    : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandScroller;