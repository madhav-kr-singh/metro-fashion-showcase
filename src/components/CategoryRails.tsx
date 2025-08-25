import { Button } from "@/components/ui/button";
import mensSlippers from "@/assets/mens-slippers.jpg";
import womensSandals from "@/assets/womens-sandals.jpg";

const menProducts = [
  {
    id: 1,
    image: mensSlippers,
    title: "6 Must Haves",
    subtitle: "Essentials",
    tag: "From ₹1,299",
    cta: "Explore Now"
  },
  {
    id: 2,
    image: mensSlippers,
    title: "Premium Styles",
    subtitle: "Collection",
    tag: "From ₹2,499",
    cta: "Shop Now"
  },
  {
    id: 3,
    image: mensSlippers,
    title: "3 Styles",
    subtitle: "Comfort First",
    tag: "From ₹999",
    cta: "Get Yours"
  }
];

const womenProducts = [
  {
    id: 1,
    image: womensSandals,
    title: "Trending Now",
    subtitle: "Sandals",
    tag: "From ₹1,599",
    cta: "Explore"
  },
  {
    id: 2,
    image: womensSandals,
    title: "Summer Vibes",
    subtitle: "Collection",
    tag: "From ₹1,999",
    cta: "Shop Now"
  },
  {
    id: 3,
    image: womensSandals,
    title: "Comfort & Style",
    subtitle: "Essentials",
    tag: "From ₹1,299",
    cta: "Discover"
  }
];

const CategoryRails = () => {
  return (
    <section className="py-16 lg:py-20 bg-secondary/30">
      <div className="container-custom">
        {/* Men's Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Shop Men's Slippers
            </h2>
            <p className="text-muted-foreground">
              Discover comfort and style in every step
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menProducts.map((product) => (
              <div
                key={product.id}
                className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-large transition-all duration-500 bg-card"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {product.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {product.subtitle}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                      {product.tag}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      {product.cta}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Women's Section */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Shop Women's Sandals
            </h2>
            <p className="text-muted-foreground">
              Step into elegance and comfort
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {womenProducts.map((product) => (
              <div
                key={product.id}
                className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-large transition-all duration-500 bg-card"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {product.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {product.subtitle}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                      {product.tag}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      {product.cta}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryRails;