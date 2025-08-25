import { Button } from "@/components/ui/button";
import splashCampaign from "@/assets/splash-campaign.jpg";

const CampaignBanner = () => {
  return (
    <section className="py-8">
      <div className="container-custom">
        <a
          href="/campaign/splash-of-style"
          className="group relative block overflow-hidden rounded-3xl shadow-large hover:shadow-hover transition-all duration-500"
        >
          <div className="aspect-[5/2] lg:aspect-[12/5] relative overflow-hidden">
            <img
              src={splashCampaign}
              alt="Splash of Style Campaign"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30" />
          </div>

          <div className="absolute inset-0 flex items-center">
            <div className="container-custom">
              <div className="max-w-xl">
                <div className="mb-4">
                  <span className="inline-block text-sm font-semibold text-accent bg-accent/20 px-4 py-2 rounded-full backdrop-blur-sm border border-accent/30">
                    Story of the Month
                  </span>
                </div>
                
                <h2 className="text-4xl lg:text-6xl font-black text-white mb-2 text-balance">
                  SPLASH OF
                </h2>
                <h3 className="text-4xl lg:text-6xl font-black text-accent mb-6 text-balance">
                  STYLE
                </h3>
                
                <p className="text-lg lg:text-xl text-white/90 mb-8 text-balance">
                  Dive into our summer collection and make a splash with every step
                </p>
                
                <Button
                  variant="hero"
                  size="xl"
                  className="group-hover:scale-105 transition-transform"
                >
                  Shop the Collection
                </Button>
              </div>
            </div>
          </div>

          {/* Secondary CTA */}
          <div className="absolute top-6 right-6">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
            >
              View Campaign
            </Button>
          </div>
        </a>
      </div>
    </section>
  );
};

export default CampaignBanner;