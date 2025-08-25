import { Button } from "@/components/ui/button";
import womensCasuals from "@/assets/womens-casuals.jpg";
import brandFocus from "@/assets/brand-focus.jpg";
import mensKolhapuris from "@/assets/mens-kolhapuris.jpg";

const features = [
  {
    id: 1,
    image: womensCasuals,
    overline: "Trending",
    title: "Women's Casuals",
    description: "Comfort meets style in our curated collection",
    cta: "Explore Now",
    link: "/women/casuals"
  },
  {
    id: 2,
    image: brandFocus,
    overline: "Featured",
    title: "Brand In Focus",
    description: "Discover premium brands and exclusive collections",
    cta: "Shop Now",
    link: "/brands/featured"
  },
  {
    id: 3,
    image: mensKolhapuris,
    overline: "Traditional",
    title: "Men's Kolhapuris",
    description: "Authentic craftsmanship meets modern comfort",
    cta: "Get Yours",
    link: "/men/kolhapuris"
  }
];

const SeasonsBest = () => {
  return (
    <section className="py-16 lg:py-20">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Season's Best
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Handpicked collections that define this season's trends and timeless classics
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <a
              key={feature.id}
              href={feature.link}
              className="group relative overflow-hidden rounded-2xl shadow-medium hover:shadow-hover transition-all duration-500"
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="mb-3">
                  <span className="inline-block text-xs font-semibold text-accent bg-accent/20 px-3 py-1 rounded-full backdrop-blur-sm border border-accent/30">
                    {feature.overline}
                  </span>
                </div>
                
                <h3 className="text-xl lg:text-2xl font-bold mb-2 text-balance">
                  {feature.title}
                </h3>
                
                <p className="text-sm lg:text-base text-white/90 mb-4 text-balance">
                  {feature.description}
                </p>
                
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm group-hover:bg-white group-hover:text-primary transition-all"
                >
                  {feature.cta}
                </Button>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SeasonsBest;