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
          name: "Home",          id: "/"},
        {
          name: "Shop",          id: "/shop"},
        {
          name: "About",          id: "/about"},
        {
          name: "Contact",          id: "/contact"},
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
          id: "p1",          name: "Birkin 30 Togo",          price: "$15,000",          variant: "Birkin",          imageSrc: "https://images.unsplash.com/photo-1594223274512-ad48835065a7?q=80&w=800&auto=format&fit=crop"},
        {
          id: "p2",          name: "Birkin 25 Epsom",          price: "$18,500",          variant: "Birkin",          imageSrc: "https://images.unsplash.com/photo-1616053736735-0b04a9d70088?q=80&w=800&auto=format&fit=crop"},
        {
          id: "p3",          name: "Birkin 35 Clemence",          price: "$14,200",          variant: "Birkin",          imageSrc: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop"},
        {
          id: "p4",          name: "Limited Gold Edition",          price: "$22,000",          variant: "Limited",          imageSrc: "https://images.unsplash.com/photo-1605217659508-316499881335?q=80&w=800&auto=format&fit=crop"},
        {
          id: "p5",          name: "Birkin 30 Noir",          price: "$16,500",          variant: "Birkin",          imageSrc: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=800&auto=format&fit=crop"},
        {
          id: "p6",          name: "Birkin 25 Etoupe",          price: "$17,900",          variant: "Birkin",          imageSrc: "https://images.unsplash.com/photo-1605217659508-316499881335?q=80&w=800&auto=format&fit=crop"},
      ]}
      title="Hermès Birkin Collection"
      description="Timeless treasures, authenticated and curated."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      title="Global Authentication"
      description="Our bags pass rigorous verification in key fashion capitals."
      names={[
        "London",        "Paris",        "Milan",        "New York",        "Tokyo"]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Elegance Boutique"
      columns={[
        {
          title: "Menu",          items: [
            {
              label: "Home",              href: "/"},
            {
              label: "Shop",              href: "/shop"},
            {
              label: "About",              href: "/about"},
            {
              label: "Contact",              href: "/contact"},
          ],
        },
        {
          title: "Info",          items: [
            {
              label: "Privacy Policy",              href: "#"},
            {
              label: "Terms of Service",              href: "#"},
            {
              label: "Returns",              href: "#"},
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