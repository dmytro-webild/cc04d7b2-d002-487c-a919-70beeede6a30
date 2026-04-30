"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';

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

  <div id="contact-form" data-section="contact-form">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Let's Talk"
      title="Contact Us"
      description="Visit us at our boutique or reach out for personalized styling advice."
      buttons={[
        {
          text: "Call Now: 7712 6577",
          href: "tel:77126577",
        },
      ]}
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Latest News"
      description="Updates from our boutique."
      blogs={[
        {
          id: "b1",
          title: "New Season Arrival",
          excerpt: "The summer collection is here.",
          imageSrc: "http://img.b2bpic.net/free-photo/energized-friendly-goodlooking-blond-s-woman-silver-stylish-dress-sunglasses-show-peace-victory-g_1258-136491.jpg",
          authorName: "Elegance Staff",
          authorAvatar: "http://img.b2bpic.net/free-photo/smiley-woman-holding-shopping-bags-medium-shot_23-2149313457.jpg",
          date: "2024-05-20",
          category: "Updates",
        },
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
