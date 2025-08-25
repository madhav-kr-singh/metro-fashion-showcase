import { Button } from "@/components/ui/button";
import lifestyleMan from "@/assets/lifestyle-man.jpg";
import lifestyleWoman from "@/assets/lifestyle-woman.jpg";

const promos = [
  {
    id: 1,
    image: lifestyleMan,
    title: "Man Mode",
    description: "Elevate your everyday style",
    link: "/men"
  },
  {
    id: 2,
    image: lifestyleWoman,
    title: "Wardrobe Goals",
    description: "Step into sophistication",
    link: "/women"
  }
];

const LifestylePromos = () => {
  return (
    <section className="py-16 lg:py-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {promos.map((promo) => (
            <a
              key={promo.id}
              href={promo.link}
              className="group relative overflow-hidden rounded-2xl shadow-medium hover:shadow-hover transition-all duration-500"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl lg:text-3xl font-bold mb-2 text-balance">
                  {promo.title}
                </h3>
                <p className="text-sm lg:text-base text-white/90 mb-4">
                  {promo.description}
                </p>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  Shop Now
                </Button>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LifestylePromos;