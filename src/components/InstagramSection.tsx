import { useState } from "react";
import { ChevronLeft, ChevronRight, Instagram, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import instagram1 from "@/assets/instagram-1.jpg";
import instagram2 from "@/assets/instagram-2.jpg";
import instagram3 from "@/assets/instagram-3.jpg";
import instagram4 from "@/assets/instagram-4.jpg";
import kurta from "@/assets/kurta.jpg";


const instagramPosts = [
  {
    id: 4,
    image: "https://cdn.shopify.com/s/files/1/0604/8828/6399/files/Multicolor_1800x1800.jpg",
    alt: "Casual loafers lifestyle",
    // link: "https://instagram.com/p/4" 
  },
  {
    id: 11,
    image:  "https://m.media-amazon.com/images/I/61paoQad7gL._SX569_.jpg",
    alt: "Eco-friendly handcrafted wooden toy tractor – natural colors, safe for kids",
    // link: "https://smris.com/products/wooden-toy-tractor-yellow-made-in-india-4-5-h-x-3-l-x-5-5-w-inches-natural-colored-kids-toys-gift-and-return-gifts?variant=40936672788528"
  },
  {
    id: 1,
    image: kurta,
    alt: "Street style with stylish sneakers",
    // link: "https://instagram.com/p/1"
  },
  {
    id: 2,
    image: "https://ideogram.ai/assets/image/lossless/response/yfpuyrrSSKy8CSSlqV2jOQ",
    alt: "Urban fashion sneakers",
    // link: "https://instagram.com/p/2"
  },
  {
    id: 3,
    image: "https://ik.imagekit.io/06lzi1146/webp/image12.webp?updatedAt=1751464904487",
    alt: "Elegant heels for special occasions",
    // link: "https://instagram.com/p/3"
  },

  {
    id: 5,
    image: "https://rukminim2.flixcart.com/image/832/832/xif0q/smartwatch/y/v/7/-original-imah76jhgpcaktrv.jpeg?q=70&crop=false",
    alt: "Summer sandals vibes",
    // link: "https://instagram.com/p/5"
  },
 
  {
    id: 8,
    image: instagram4,
    alt: "Athletic performance shoes",
    // link: "https://instagram.com/p/8"
  },
  {
    id: 9,
    image: "https://thehouseofganges.com/cdn/shop/files/Lifestyleimage_19359221-d5ed-4cb8-8636-7e505e7a58dc.webp?v=1727157971&width=3000",
    alt: "Charcoal Caramel Vegan-leather Tote Bag – perfect for work and weekend use",
    // link: "https://www.thestrokesgallery.com/products/charcoal-caramel-box-tote-bag?variant=43761655742633"
  },
  {
    id: 10,
    image: "https://www.laptopstoreindia.com/image/cache/catalog/Apple%20Mac%20pro/apple-macbook-pro-with-touch-bar-core-i5-10th-gen-800x800.png",
    alt: "Apple MacBook Air 15-inch with M4 chip – lightweight and powerful performance laptop",
    // link: "https://www.apple.com/in/macbook-air/"
  },
  
  {
    id: 12,
    image: "https://ik.imagekit.io/06lzi1146/webp/image1.webp?updatedAt=1751464904521",
    alt: "Handcrafted Pottery Vase –Colorful Handcrafted Pottery Vase .Vivid hand painted ceramic vase with floral design",
    // link: "https://ik.imagekit.io/06lzi1146/webp/image2.webp?updatedAt=1751464904484"
  },
];

const InstagramSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const postsPerView = 5;
  const maxIndex = Math.max(0, instagramPosts.length - postsPerView);

  const scrollLeft = () => {
    setCurrentIndex(Math.max(0, currentIndex - 1));
  };

  const scrollRight = () => {
    setCurrentIndex(Math.min(maxIndex, currentIndex + 1));
  };

  return (
    <section className="py-16 lg:py-20 bg-secondary/20">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Shop from the Gram
          </h2>
          {/* <div className="flex items-center justify-center space-x-2 text-muted-foreground mb-6">
            <Instagram className="h-5 w-5" />
            <span className="font-medium">@metroshoesindia</span>
          </div> */}
          <p className="text-muted-foreground">
            Get inspired by our community and share your ZaySoo style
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
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-6 z-10 bg-background shadow-medium"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollRight}
              disabled={currentIndex >= maxIndex}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-6 z-10 bg-background shadow-medium"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Instagram Posts */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out lg:grid lg:grid-cols-5 lg:gap-4 lg:transform-none gap-4"
              style={{
                transform: `translateX(-${currentIndex * 25}%)`,
              }}
            >
              {instagramPosts.map((post) => (
                <a
                  key={post.id}
                  // href={post.link || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-64 lg:w-auto group relative overflow-hidden rounded-xl shadow-soft hover:shadow-large  transition-all duration-300"
                >
                  <div className="aspect-square relative overflow-hidden cursor-pointer">
                    <img
                      src={post.image}
                      alt={post.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/90 backdrop-blur-sm rounded-full p-3">
                        <ExternalLink className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Mobile Scroll Indicators */}
          <div className="lg:hidden flex justify-center mt-6 space-x-2">
            {Array.from({ length: Math.ceil(instagramPosts.length / 2) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  currentIndex === index ? "bg-accent" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            <Instagram className="h-5 w-5 mr-2" />
            View Gallery
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;