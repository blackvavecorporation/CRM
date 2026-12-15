export const SITE_CONFIG = {
  brandName: "YourBrand",
  tagline: "Modular SaaS CRM for modern revenue teams.",
  description:
    "Unify leads, sales pipelines, WhatsApp, cloud calling, email, AI assistance, and workflow automation in one modular CRM platform.",
  domain: "yourbrand.example.com",
  contact: {
    email: "hello@yourbrand.example.com",
    supportEmail: "support@yourbrand.example.com",
    phone: "+1 (555) 000-0000 [Placeholder]",
    address: "123 Innovation Way, Suite 400, City, Country [Placeholder]",
    hours: "Mon–Fri, 9:00 AM – 6:00 PM [Placeholder]",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: {
    product: [
      { label: "Platform Overview", href: "/#modules" },
      { label: "Services & Modules", href: "/services" },
      { label: "Pricing Plans", href: "/pricing" },
      { label: "FAQ", href: "/#faq" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Book a Demo", href: "/contact?subject=demo" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
} as const;
