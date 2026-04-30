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
      title="Redefining Everyday Elegance"
      description="Discover our meticulously curated collection of luxury fashion, designed for the modern woman who values both style and substance."
      leftCarouselItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/image-stylsh-beautiful-woman-looking-surprised-shocked-reaction-camera-posing-trench-coat_1258-120708.jpg", imageAlt: "Collection 1" },
        { imageSrc: "http://img.b2bpic.net/free-photo/stylish-happy-girl-shopping-portrait-modern-woman-with-shop-bag-laughing-smiling-satisfied_1258-120470.jpg", imageAlt: "Collection 2" },
        { imageSrc: "http://img.b2bpic.net/free-photo/friends-shopping-second-hand-market_23-2149353746.jpg", imageAlt: "Collection 3" },
        { imageSrc: "http://img.b2bpic.net/free-photo/gorgeous-blonde-fashion-model-sits-white-suit-soft-armchair_8353-5485.jpg", imageAlt: "Collection 4" },
        { imageSrc: "http://img.b2bpic.net/free-photo/woman-fancy-black-dress_1303-13867.jpg", imageAlt: "Collection 5" },
        { imageSrc: "http://img.b2bpic.net/free-photo/beautiful-sexy-model-woman-shiny-lace-evening-dress-posing-sitting-chair-beige-color_285396-7779.jpg", imageAlt: "Collection 6" }
      ]}
      rightCarouselItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/pretty-blonde-woman-with-wavy-hair-dressed-skirt-light-blouse-white-jacket-sits-chair_197531-33594.jpg", imageAlt: "Detail 1" },
        { imageSrc: "http://img.b2bpic.net/free-photo/beauty-fashion-concept-full-length-shot-happy-young-woman-luxury-black-dress-jewelry-h_1258-161427.jpg", imageAlt: "Detail 2" },
        { imageSrc: "http://img.b2bpic.net/free-photo/luxury-blond-woman-black-dress-posing-chair-apartments_613910-7016.jpg", imageAlt: "Detail 3" },
        { imageSrc: "http://img.b2bpic.net/free-photo/full-shot-women-shopping-together_23-2149241323.jpg", imageAlt: "Detail 4" },
        { imageSrc: "http://img.b2bpic.net/free-photo/young-blonde-curly-haired-woman-classic-style-white-suit-sitting-posing-stairs-beautiful-caucasian-bride-model-girl-wedding-fashionable-clothes-wedding-style_8353-12571.jpg", imageAlt: "Detail 5" },
        { imageSrc: "http://img.b2bpic.net/free-photo/attractive-elegant-lady-white-suit-touches-hair-blonde-lady-skirt-jacket-blouse-poses-i_197531-33590.jpg", imageAlt: "Detail 6" }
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
          media: { imageSrc: "http://img.b2bpic.net/free-photo/owner-getting-ready-reopening_23-2149142189.jpg", imageAlt: "Visit" }
        },
        {
          title: "Our Location",          description: "Building No 25, Zone 61, Street 900, Doha.",          items: [{ icon: MapPin, text: "Central Location" }],
          reverse: true,
          media: { imageSrc: "http://img.b2bpic.net/free-photo/sharming-elegant-young-african-american-woman-with-long-curly-hair-wearing-jumpsuit-posing-cafe-indoor_627829-5563.jpg", imageAlt: "Location" }
        },
        {
          title: "Customer Support",          description: "Contact us directly via phone for inquiries.",          items: [{ icon: Phone, text: "7712 6577" }],
          reverse: false,
          media: { imageSrc: "http://img.b2bpic.net/free-photo/portrait-sexy-female-with-blond-curly-hair_613910-7022.jpg", imageAlt: "Phone" }
        }
      ]}
      title="Our Signature Services"
      description="Premium customer service in Doha, tailored to your needs."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        { id: "1", name: "Sarah Ahmed", role: "Collector", company: "Doha Fashion", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/woman-jacket-street-outdoor-shopping_1157-4260.jpg" },
        { id: "2", name: "Fatima Al-Sayed", role: "Architect", company: "DesignCo", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/gorgeous-young-woman-holding-shopping-bags_23-2148316146.jpg" },
        { id: "3", name: "Layla Khalil", role: "Editor", company: "Style Daily", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-brunette-young-woman-taking-selfie-smartphone-her-dressing-room-wardrobe-she-showing-peace-kiss-she-wearing-stylish-clothes_197531-1706.jpg" }
      ]}
      kpiItems={[
        { value: "100+", label: "Happy Clients" },
        { value: "500+", label: "Products Sold" },
        { value: "4.9/5", label: "Avg Rating" }
      ]}
      title="Client Reflections"
      description="Excellence defined by those who experience it."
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
      copyrightText="© 2024 Elegance Boutique."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}