import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const paymentPartners = [
    "Visa", "Mastercard", "PayPal", "UPI", "PhonePe", "Paytm", "GooglePay", "Razorpay"
  ];

  const footerLinks = {
    shop: [
      { label: "Men's Shoes", href: "/men" },
      { label: "Women's Shoes", href: "/women" },
      { label: "Kids Footwear", href: "/kids" },
      { label: "Brands", href: "/brands" },
      { label: "Sale", href: "/sale" },
      { label: "New Arrivals", href: "/new" },
      { label: "Accessories", href: "/accessories" },
      { label: "Bags", href: "/bags" }
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
      { label: "Store Locator", href: "/stores" },
      { label: "Loyalty Program", href: "/loyalty" },
      { label: "Contact Us", href: "/contact" },
      { label: "Franchise", href: "/franchise" },
      { label: "Investor Relations", href: "/investors" }
    ],
    support: [
      { label: "Shipping & Returns", href: "/shipping" },
      { label: "Size Guide", href: "/size-guide" },
      { label: "Product Care", href: "/care" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Sitemap", href: "/sitemap" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" }
    ],
    partners: [
      { label: "Nike", href: "/brands/nike" },
      { label: "Adidas", href: "/brands/adidas" },
      { label: "Puma", href: "/brands/puma" },
      { label: "Reebok", href: "/brands/reebok" },
      { label: "Crocs", href: "/brands/crocs" },
      { label: "Fila", href: "/brands/fila" },
      { label: "Skechers", href: "/brands/skechers" },
      { label: "New Balance", href: "/brands/new-balance" }
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com/metroshoes", label: "Facebook" },
    { icon: Twitter, href: "https://twitter.com/metroshoes", label: "Twitter" },
    { icon: Instagram, href: "https://instagram.com/metroshoesindia", label: "Instagram" },
    { icon: Youtube, href: "https://youtube.com/metroshoes", label: "YouTube" }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Payment Partners */}
      <div className="border-b border-primary-foreground/10">
        <div className="container-custom py-6">
          <div className="text-center">
            <h3 className="text-sm font-medium mb-4 text-primary-foreground/80">
              Payment Partners
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-6">
              {paymentPartners.map((partner) => (
                <div
                  key={partner}
                  className="bg-primary-foreground/10 px-4 py-2 rounded-lg text-xs font-medium"
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Shop */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Shop</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">More Info</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Partners</h3>
            <ul className="space-y-3">
              {footerLinks.partners.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 mt-1 text-primary-foreground/60" />
              <div>
                <h4 className="font-medium mb-1">Head Office</h4>
                <p className="text-sm text-primary-foreground/80">
                  Metro Shoes Ltd.<br />
                  Mumbai, Maharashtra 400001<br />
                  India
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Phone className="h-5 w-5 mt-1 text-primary-foreground/60" />
              <div>
                <h4 className="font-medium mb-1">Customer Care</h4>
                <p className="text-sm text-primary-foreground/80">
                  +91 1800-XXX-XXXX<br />
                  Mon-Sat: 9 AM - 7 PM
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Mail className="h-5 w-5 mt-1 text-primary-foreground/60" />
              <div>
                <h4 className="font-medium mb-1">Email Support</h4>
                <p className="text-sm text-primary-foreground/80">
                  support@metroshoes.com<br />
                  orders@metroshoes.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Logo and Copyright */}
            <div className="flex items-center space-x-6">
              <div className="text-2xl font-bold">METRO</div>
              <p className="text-sm text-primary-foreground/60">
                © {currentYear} Metro Shoes. All rights reserved.
              </p>
            </div>

            {/* Social Media */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;