"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TextAbout from '@/components/sections/about/TextAbout';
import { Diamond } from "lucide-react";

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

  <div id="about-story" data-section="about-story">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Story"
      title="Elegance in Every Stitch"
      description="At Elegance Boutique, we believe that luxury is not just a label; it's an experience. We curate the finest Hermès Birkin bags for our discerning clientele in Doha."
      subdescription="Our mission is to celebrate individuality while maintaining the highest standard of sophistication in every product we offer."
      icon={Diamond}
      imageSrc="https://images.unsplash.com/photo-1594223274512-ad48835065a7?q=80&w=800&auto=format&fit=crop"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Commitment to Excellence"
      tag="Values"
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