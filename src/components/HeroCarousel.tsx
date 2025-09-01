import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import heroShoe from "@/assets/hero-shoe.jpg";
import heroHandbag from "@/assets/hero-handbag.jpg";
import heroSmartwatch from "@/assets/hero-smartwatch.jpg";

const slides = [
  {
    "id": 1,
    "image": "https://ik.imagekit.io/06lzi1146/of-a-white-and-pink-jacket-hanging-on-a-wall-with-copy-space-with-copy-space-free-photo.jpg?updatedAt=1756280694533",
    "title": "Luxury",
    "subtitle": "OUTERWEAR",
    "description": "Premium Jackets",
    "cta": "Explore",
    "overlay": "Elevate your style with premium statement pieces"
  },
  {
    "id": 2,
    "image": "https://ik.imagekit.io/06lzi1146/of-a-spoon-with-white-powder-on-a-vibrant-blue-background-with-copy-space-free-photo.jpg?updatedAt=1756280694565",
    "title": "Fresh & Minimal",
    "subtitle": "ESSENTIALS",
    "description": "Everyday Collection",
    "cta": "Shop Now",
    "overlay": "Perfect blend of comfort and style for daily wear"
  },

  {
    "id": 3,
    "image": "https://ik.imagekit.io/06lzi1146/ChatGPT%20Image%20Aug%2027,%202025,%2003_09_06%20PM.png",
    "title": "Sneaker Drop",
    "subtitle": "LIGHTWEIGHT",
    "description": "Footwear Collection",
    "cta": "Discover",
    "overlay": "Comfort and streetwear style redefined"
  }
];

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (!isAutoplay) return;
    
    const timer = setInterval(nextSlide, 3000);
    return () => clearInterval(timer);
  }, [isAutoplay]);

  return (
    <section 
      className="relative h-[320px] md:h-[420px] lg:h-[600px] overflow-hidden"
      // onMouseEnter={() => setIsAutoplay(false)}
      onMouseLeave={() => setIsAutoplay(true)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Product showcase carousel"
    >
      {/* Slides */}
      <div className="relative h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={cn(
              "absolute inset-0 transition-all duration-700 ease-in-out",
              index === currentSlide
                ? "opacity-100 translate-x-0"
                : index < currentSlide
                ? "opacity-0 -translate-x-full"
                : "opacity-0 translate-x-full"
            )}
          >
            <div className="relative h-full">
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="absolute inset-0 gradient-hero" />
              </div>

              {/* Content */}
              <div className="relative h-full container-custom">
                <div className="flex items-center h-full">
                  <div className="max-w-xl text-left">
                    <p className="text-sm lg:text-base text-muted-foreground mb-2 font-medium">
                      {slide.overlay}
                    </p>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-2 text-balance">
                      {slide.title}
                    </h1>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-accent mb-2 text-balance">
                      {slide.subtitle}
                    </h2>
                    <p className="text-2xl md:text-3xl lg:text-4xl font-light text-muted-foreground mb-8 text-balance">
                      {slide.description}
                    </p>
                    <Button variant="hero" size="xl" className="shadow-hover">
                      {slide.cta}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="absolute inset-y-0 left-4 flex items-center">
        <Button
          variant="outline"
          size="icon"
          onClick={prevSlide}
          className="bg-background/80 backdrop-blur-sm hover:bg-background shadow-medium"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
      </div>
      <div className="absolute inset-y-0 right-4 flex items-center">
        <Button
          variant="outline"
          size="icon"
          onClick={nextSlide}
          className="bg-background/80 backdrop-blur-sm hover:bg-background shadow-medium"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
        <div className="flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "w-3 h-3 rounded-full transition-all duration-300",
                index === currentSlide
                  ? "bg-accent shadow-medium"
                  : "bg-background/50 hover:bg-background/70"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Live region for screen readers */}
      <div
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      >
        Slide {currentSlide + 1} of {slides.length}: {slides[currentSlide].title} {slides[currentSlide].subtitle}
      </div>
    </section>
  );
};

export default HeroCarousel;