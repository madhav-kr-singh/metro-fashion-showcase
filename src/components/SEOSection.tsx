const SEOSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-card">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <div className="grid md:grid-cols-2 gap-12 text-sm leading-relaxed text-muted-foreground">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                About Metro Shoes
              </h3>
              <p className="mb-4">
                Founded in 1955, Metro Shoes has been India's premier footwear destination for over six decades. 
                We pride ourselves on offering an extensive assortment of high-quality shoes for men, women, and children, 
                featuring both international brands and our exclusive in-house collections.
              </p>
              <p>
                Our commitment to quality, comfort, and style has made us a trusted name across India, 
                with over 600 stores nationwide and a comprehensive online presence serving customers globally.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Online Shopping Experience
              </h3>
              <p className="mb-4">
                Metro Shoes online store brings you the complete range of footwear from casual sneakers to formal dress shoes, 
                athletic footwear to elegant heels, and traditional ethnic shoes to contemporary designer pieces. 
                Our user-friendly platform ensures a seamless shopping experience with secure payments, 
                easy returns, and nationwide delivery.
              </p>
              <p>
                Discover the perfect pair for every occasion, backed by our quality guarantee and exceptional customer service 
                that has defined the Metro Shoes experience for generations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SEOSection;