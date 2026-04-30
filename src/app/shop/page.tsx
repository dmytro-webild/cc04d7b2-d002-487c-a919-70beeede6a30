"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';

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
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Shop",
          id: "/shop",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Elegance Boutique"
    />
  </div>

  <div id="shop-products" data-section="shop-products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Evening Silk Gown",
          price: "$1,200",
          variant: "Evening",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-person-with-wavy-texture_23-2150169240.jpg",
        },
        {
          id: "p2",
          name: "Casual Chic Blazer",
          price: "$450",
          variant: "Casual",
          imageSrc: "http://img.b2bpic.net/free-photo/women-shopping-buying-consumer-products-customer-day-celebration_23-2151623491.jpg",
        },
        {
          id: "p3",
          name: "Summer Floral Dress",
          price: "$320",
          variant: "Dresses",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-shopping-second-hand-market_23-2149353700.jpg",
        },
        {
          id: "p4",
          name: "Classic Wool Coat",
          price: "$850",
          variant: "Evening",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-posing-as-greek-goddess_23-2150099204.jpg",
        },
        {
          id: "p5",
          name: "Everyday Silk Scarf",
          price: "$150",
          variant: "Casual",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-woman-holding-pants_23-2149241324.jpg",
        },
        {
          id: "p6",
          name: "Luxury Evening Clutch",
          price: "$290",
          variant: "Dresses",
          imageSrc: "http://img.b2bpic.net/free-photo/picture-charming-caucasian-lady-sits-black-leather-armchair-poses-camera_132075-9611.jpg",
        },
      ]}
      title="Exquisite Collections"
      description="Timeless pieces for every occasion."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      title="Our Network"
      description="Global distribution partners."
      names={[
        "London",
        "Paris",
        "Milan",
        "New York",
        "Tokyo",
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Elegance Boutique"
      columns={[
        {
          title: "Menu",
          items: [
            {
              label: "Home",
              href: "/",
            },
            {
              label: "Shop",
              href: "/shop",
            },
            {
              label: "About",
              href: "/about",
            },
            {
              label: "Contact",
              href: "/contact",
            },
          ],
        },
        {
          title: "Info",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Returns",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Elegance Boutique. Building No 25, Zone 61, Street 900, Doha."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
