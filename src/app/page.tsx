"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TeamCardEleven from '@/components/sections/team/TeamCardEleven';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Clock, MapPin, Phone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="largeSmallSizeMediumTitles"
        background="aurora"
        cardStyle="inset"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        { name: "Home", id: "/" },
        { name: "Shop", id: "/shop" },
        { name: "About", id: "/about" },
        { name: "Contact", id: "/contact" },
      ]}
      brandName="Elegance Boutique"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{ variant: "gradient-bars" }}
      title="The Ultimate Hermès Collection"
      description="Discover our meticulously curated collection of authentic Birkin bags, designed for the modern woman who values timeless elegance."
      leftCarouselItems={[
        { imageSrc: "https://images.unsplash.com/photo-1594223274512-ad48835065a7?q=80&w=800&auto=format&fit=crop", imageAlt: "Birkin 1" },
        { imageSrc: "https://images.unsplash.com/photo-1616053736735-0b04a9d70088?q=80&w=800&auto=format&fit=crop", imageAlt: "Birkin 2" },
        { imageSrc: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=800&auto=format&fit=crop", imageAlt: "Birkin 3" }
      ]}
      rightCarouselItems={[
        { imageSrc: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop", imageAlt: "Birkin 4" },
        { imageSrc: "https://images.unsplash.com/photo-1605217659508-316499881335?q=80&w=800&auto=format&fit=crop", imageAlt: "Birkin 5" },
        { imageSrc: "https://images.unsplash.com/photo-1605217659508-316499881335?q=80&w=800&auto=format&fit=crop", imageAlt: "Birkin 6" }
      ]}
      buttons={[{ text: "Shop Now", href: "/shop" }, { text: "Explore Collection", href: "/shop" }]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Visiting Hours",          description: "3:00 PM - 11:00 PM, Sunday to Saturday.",          items: [{ icon: Clock, text: "Open 7 days a week" }],
          reverse: false,
          media: { imageSrc: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop", imageAlt: "Birkin In Boutique" }
        },
        {
          title: "Our Location",          description: "Building No 25, Zone 61, Street 900, Doha.",          items: [{ icon: MapPin, text: "Central Location" }],
          reverse: true,
          media: { imageSrc: "https://images.unsplash.com/photo-1616053736735-0b04a9d70088?q=80&w=800&auto=format&fit=crop", imageAlt: "Location" }
        },
        {
          title: "Customer Support",          description: "Contact us directly via phone for inquiries about our Birkin inventory.",          items: [{ icon: Phone, text: "7712 6577" }],
          reverse: false,
          media: { imageSrc: "https://images.unsplash.com/photo-1594223274512-ad48835065a7?q=80&w=800&auto=format&fit=crop", imageAlt: "Birkin Closeup" }
        }
      ]}
      title="Signature Hermès Services"
      description="Premium authentication and luxury concierge service in Doha."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        { id: "1", name: "Sarah Ahmed", role: "Collector", company: "Doha Fashion", rating: 5, imageSrc: "https://images.unsplash.com/photo-1594223274512-ad48835065a7?q=80&w=800&auto=format&fit=crop" },
        { id: "2", name: "Fatima Al-Sayed", role: "Architect", company: "DesignCo", rating: 5, imageSrc: "https://images.unsplash.com/photo-1616053736735-0b04a9d70088?q=80&w=800&auto=format&fit=crop" },
        { id: "3", name: "Layla Khalil", role: "Editor", company: "Style Daily", rating: 5, imageSrc: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop" }
      ]}
      kpiItems={[
        { value: "100+", label: "Authentic Bags" },
        { value: "500+", label: "Satisfied Clients" },
        { value: "4.9/5", label: "Avg Rating" }
      ]}
      title="Collector Reflections"
      description="Authenticity and elegance confirmed by our discerning clients."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Elegance Boutique"
      columns={[
        {
          title: "Menu",          items: [{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }]
        },
        {
          title: "Info",          items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Service", href: "#" }, { label: "Returns", href: "#" }]
        }
      ]}
      copyrightText="© 2024 Elegance Boutique. Specialized in Hermès Birkin authentication."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}