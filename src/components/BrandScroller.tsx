import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const brands = [
  { name: "METRO", logo: "METRO" },
  { name: "Nike", logo: "NIKE" },
  { name: "Adidas", logo: "ADIDAS" },
  { name: "Crocs", logo: "CROCS" },
  { name: "Puma", logo: "PUMA" },
  { name: "Fila", logo: "FILA" },
  { name: "Reebok", logo: "REEBOK" },
  { name: "Skechers", logo: "SKECHERS" },
  { name: "New Balance", logo: "NEW BALANCE" },
  { name: "Converse", logo: "CONVERSE" }
];

const BrandScroller = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const brandsPerView = 6;
  const maxIndex = Math.max(0, brands.length - brandsPerView);

  const scrollLeft = () => {
    setCurrentIndex(Math.max(0, currentIndex - 1));
  };

  const scrollRight = () => {
    setCurrentIndex(Math.min(maxIndex, currentIndex + 1));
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
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out lg:grid lg:grid-cols-6 lg:gap-6 lg:transform-none gap-4"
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
                  <div className="bg-card border border-border rounded-2xl p-6 lg:p-8 text-center hover:shadow-large transition-all duration-300 group-hover:-translate-y-1 h-24 lg:h-28 flex items-center justify-center">
                    <span className="font-bold text-lg lg:text-xl text-foreground group-hover:text-accent transition-colors">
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