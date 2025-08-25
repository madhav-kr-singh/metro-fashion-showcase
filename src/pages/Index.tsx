import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import LifestylePromos from "@/components/LifestylePromos";
import CategoryRails from "@/components/CategoryRails";
import BrandScroller from "@/components/BrandScroller";
import SeasonsBest from "@/components/SeasonsBest";
import CampaignBanner from "@/components/CampaignBanner";
import InstagramSection from "@/components/InstagramSection";
import SEOSection from "@/components/SEOSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Metro Shoes",
            "url": "https://metroshoes.com",
            "logo": "https://metroshoes.com/logo.png",
            "description": "Premium footwear retailer in India with 600+ stores",
            "foundingDate": "1955",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+91-1800-XXX-XXXX",
              "contactType": "customer service"
            },
            "sameAs": [
              "https://facebook.com/metroshoes",
              "https://instagram.com/metroshoesindia",
              "https://twitter.com/metroshoes"
            ]
          })
        }}
      />

      <Header />
      
      <main>
        {/* Skip to main content for accessibility */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-accent text-accent-foreground px-4 py-2 rounded-lg z-50"
        >
          Skip to main content
        </a>
        
        <div id="main-content" className="pt-24 lg:pt-28">
          <HeroCarousel />
          <LifestylePromos />
          <CategoryRails />
          <BrandScroller />
          <SeasonsBest />
          <CampaignBanner />
          <InstagramSection />
          <SEOSection />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;