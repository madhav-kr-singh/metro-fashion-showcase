import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import mensSlippers from "@/assets/mens-slippers.jpg";
import womensSandals from "@/assets/womens-sandals.jpg";
import productSneakers from "@/assets/product-sneakers.jpg";
import productFormal from "@/assets/product-formal.jpg";
import productSandals from "@/assets/product-sandals.jpg";
import productLoafers from "@/assets/product-loafers.jpg";

const menProducts = [
  {
    id: 1,
    image: "https://ik.imagekit.io/06lzi1146/image1.webp?updatedAt=1756280694449",
    title: "The Roadster Leather Jacket",
    subtitle: "Full-grain leather with plush polyester lining",
    tag: "₹12,999",
    originalPrice: "₹17,499",
    cta: "Shop Now",
    link: "https://thursdayboots.com/products/mens-roadster-leather-jacket-black-coffee"
  },
  {
    id: 2,
    image: "https://ik.imagekit.io/06lzi1146/1024x1024-Men-Jacket-Roadster-BlackCoffee-102221-1_1024x1024.jpg?updatedAt=1756280694489",
    title: "Waxed Canvas Field Jacket",
    subtitle: "Water-resistant waxed cotton with flannel lining",
    tag: "₹10,499",
    originalPrice: "₹14,999",
    cta: "Explore",
    link: "https://thursdayboots.com/products/mens-waxed-canvas-field-jacket-khaki"
  },
  {
    id: 1,
    image: productSneakers,
    title: "Premium Sneakers",
    subtitle: "Modern athletic design with comfort",
    tag: "₹2,999",
    originalPrice: "₹3,999",
    cta: "Shop Now"
  },
  // {
  //   id: 2,
  //   image: productFormal,
  //   title: "Formal Oxfords", 
  //   subtitle: "Classic business footwear",
  //   tag: "₹4,599",
  //   originalPrice: "₹5,999", 
  //   cta: "Explore"
  // },
 
];

const womenProducts = [
  {
    id: 4,
    image: productSandals,
    title: "Elegant Sandals",
    subtitle: "Gold strap summer collection",
    tag: "₹2,199",
    originalPrice: "₹2,799",
    cta: "Shop Now"
  },
  {
    id: 5, 
    image: productLoafers,
    title: "Casual Loafers",
    subtitle: "Comfortable everyday shoes",
    tag: "₹1,899",
    originalPrice: "₹2,499",
    cta: "Explore"
  },
  {
    id: 6,
    image: womensSandals,
    title: "Designer Heels",
    subtitle: "Perfect for special occasions",
    tag: "₹3,299",
    originalPrice: "₹4,199",
    cta: "View All"
  }
];

const CategoryRails = () => {
  return (
    <section className="py-16 lg:py-20 bg-secondary/30">
      <div className="container-custom">
        {/* Men's Section */}
        <div className="mb-16">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Shop Men's Collection
              </h2>
              <p className="text-muted-foreground">
                Discover comfort and style in every step
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menProducts.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 100}>
                <div className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-large transition-all duration-500 bg-card hover:-translate-y-2 cursor-pointer ">
                  <div className="aspect-[4/3] relative overflow-hidden ">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-2 py-1 rounded-lg text-xs font-medium">
                      25% OFF
                    </div>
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
                      <div className="flex flex-col">
                        <span className="text-foreground font-bold text-xl">{product.tag}</span>
                        <span className="text-muted-foreground text-sm line-through">{product.originalPrice}</span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary hover:text-primary-foreground"
                      >
                        {product.cta}
                      </Button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Women's Section */}
        {/* <div>
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Shop Women's Collection
              </h2>
              <p className="text-muted-foreground">
                Step into elegance and comfort
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {womenProducts.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 100}>
                <div className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-large transition-all duration-500 bg-card hover:-translate-y-2">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-2 py-1 rounded-lg text-xs font-medium">
                      30% OFF
                    </div>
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
                      <div className="flex flex-col">
                        <span className="text-foreground font-bold text-xl">{product.tag}</span>
                        <span className="text-muted-foreground text-sm line-through">{product.originalPrice}</span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary hover:text-primary-foreground"
                      >
                        {product.cta}
                      </Button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default CategoryRails;