"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroSplitDoubleCarousel from "@/components/sections/hero/HeroSplitDoubleCarousel";
import FeatureBento from "@/components/sections/feature/FeatureBento";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import FeatureCardSixteen from "@/components/sections/feature/FeatureCardSixteen";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import TeamCardFive from "@/components/sections/team/TeamCardFive";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBase from "@/components/sections/footer/FooterBase";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import { Sparkles, Search, ArrowUpRight, Monitor, Shield, Zap, Puzzle, TrendingUp, Lock, Phone, MessageCircle, BookOpen, Tv, Camera, Music, Settings, Award, Users } from "lucide-react";

export default function WebAgency2Page() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="none"
      cardStyle="glass-elevated"
      primaryButtonStyle="metallic"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <ReactLenis root>
        <NavbarLayoutFloatingOverlay
          brandName="BuildNest"
          navItems={[
            { name: "Work", id: "work" },
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Get Started", href: "#contact" }}
        />
        <HeroSplitDoubleCarousel
          title="Building Your Digital Nest"
          description="We craft immersive 3D-styled websites, high-performance mobile apps, and enterprise-grade software to define the next generation of your business."
          tag="3D Digital Agency"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "canvas-reveal" }}
          buttons={[
            { text: "Start Project", href: "#contact" },
            { text: "View Case Studies", href: "#work" },
          ]}
          buttonAnimation="slide-up"
          carouselPosition="right"
          leftCarouselItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/abstract-neon-background_23-2150737847.jpg", imageAlt: "3D web interface exploration" },
            { imageSrc: "http://img.b2bpic.net/free-photo/ui-ux-representations-with-smartphone_23-2150201865.jpg", imageAlt: "Mobile app dashboard" },
            { imageSrc: "http://img.b2bpic.net/free-photo/vertical-banners-sales-promo_23-2150653389.jpg", imageAlt: "3D e-commerce platform" },
          ]}
          rightCarouselItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/programming-code-executing-software-ui-computer-monitor-apartment-office_482257-122990.jpg", imageAlt: "SaaS software interface" },
            { imageSrc: "http://img.b2bpic.net/free-photo/3d-abstract-colorful-composition-with-black-spheres_250435-1272.jpg", imageAlt: "Immersive brand experience" },
            { imageSrc: "http://img.b2bpic.net/free-photo/3d-graph-computer-illustration_23-2151884888.jpg", imageAlt: "3D interactive dashboard" },
          ]}
          carouselItemClassName="!aspect-[4/5]"
        />
        <FeatureBento
          title="Our Technical Core"
          description="Comprehensive solutions designed for scale and aesthetic impact."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          buttons={[{ text: "Explore Tech", href: "#services" }]}
          buttonAnimation="slide-up"
          features={[
            {
              title: "3D Web Experience",              description: "Utilizing WebGL and custom shaders to create immersive environments that dramatically increase user dwell time and brand retention.",              bentoComponent: "marquee",              centerIcon: Sparkles,
              variant: "text",              texts: ["Three.js", "WebGL", "Interactive 3D", "Motion Design", "Immersive UI", "Custom Shaders"],
            },
            {
              title: "Mobile App Dev",              description: "Cross-platform mobile applications that look and feel like native experiences.",              bentoComponent: "media-stack",              items: [
                { imageSrc: "http://img.b2bpic.net/free-photo/filter-icon-front-side_187299-45145.jpg", imageAlt: "App UI" },
                { imageSrc: "http://img.b2bpic.net/free-photo/outgoing-call-calling-communication-concept_53876-125180.jpg", imageAlt: "App UI" },
                { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=baty5p", imageAlt: "App UI" },
              ],
            },
            {
              title: "Enterprise Software",              description: "Scalable architecture and robust logic for your complex business needs.",              bentoComponent: "reveal-icon",              icon: Monitor,
            },
          ]}
        />
        <FeatureCardTwentySix
          title="Showcase Projects"
          description="Where creativity meets complex technical engineering."
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "View Full Portfolio", href: "#work" }]}
          buttonAnimation="slide-up"
          cardClassName="!h-auto aspect-video"
          features={[
            {
              title: "NestStream",              description: "Real-time 3D streaming analytics platform",              imageSrc: "http://img.b2bpic.net/free-photo/3d-render-abstract-techno-with-flowing-lines-particles_1048-13718.jpg",              imageAlt: "NestStream UI",              buttonIcon: ArrowUpRight,
              buttonHref: "#"},
            {
              title: "Global Logistics",              description: "Inventory management system for international scale",              imageSrc: "http://img.b2bpic.net/free-photo/financial-program-user-interface-pc-screen-home-office-desk_482257-118861.jpg",              imageAlt: "Logistics UI",              buttonIcon: ArrowUpRight,
              buttonHref: "#"},
            {
              title: "FinPulse",              description: "3D data visualization for fintech startups",              imageSrc: "http://img.b2bpic.net/free-vector/banking-app-interface_23-2148600650.jpg",              imageAlt: "FinPulse dashboard",              buttonIcon: ArrowUpRight,
              buttonHref: "#"},
            {
              title: "HealthCore App",              description: "Patient monitoring mobile application",              imageSrc: "http://img.b2bpic.net/free-photo/diabetic-man-checking-glucose-patch-sensor_23-2150766864.jpg",              imageAlt: "HealthCore mobile",              buttonIcon: ArrowUpRight,
              buttonHref: "#"},
          ]}
        />
        <TestimonialCardFifteen
          testimonial="BuildNest didn't just build our app; they engineered an immersive 3D experience that redefined our industry positioning. The quality of their software development is unmatched."
          rating={5}
          author="— Alex Rivers, CTO at TechStream"
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/portrait-bald-senior-dressed-stylish-suit-posing-against-dark-background_613910-17578.jpg", alt: "CEO Portrait" },
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
        />
        <MetricCardOne
          title="Our Impact"
          description="Measured success through code and user satisfaction."
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          metrics={[
            { id: "p1", value: "50+", title: "Launch Cycles", description: "Deployment cycles managed per year", icon: Award },
            { id: "p2", value: "98%", title: "Retention", description: "Long-term client partnership rate", icon: Users },
            { id: "p3", value: "15ms", title: "Avg Latency", description: "Optimized performance for 3D apps", icon: TrendingUp },
          ]}
        />
        <TeamCardFive
          title="The Engineering Team"
          description="Experts in 3D visualization, systems architecture, and mobile development."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          team={[
            { id: "1", name: "Elena Voss", role: "3D Systems Engineer", imageSrc: "http://img.b2bpic.net/free-photo/portrait-female-mechanic-repair-garage_107420-95937.jpg", imageAlt: "Elena" },
            { id: "2", name: "Marcus Thorne", role: "Lead Product Designer", imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-posing-cv_23-2149927575.jpg", imageAlt: "Marcus" },
            { id: "3", name: "Jia Wei", role: "Mobile Architect", imageSrc: "http://img.b2bpic.net/free-photo/male-graphic-designer-using-digital-tablet_1170-1092.jpg", imageAlt: "Jia" },
          ]}
        />
        <FaqBase
          title="Common Inquiries"
          description="Clarifying the build process at BuildNest."
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          faqs={[
            { id: "1", title: "How do we handle 3D performance?", content: "We utilize optimized shader pipelines and lazy-loading techniques to ensure 3D elements never degrade performance." },
            { id: "2", title: "What is your tech stack?", content: "We work primarily with Next.js, React Native, Three.js, and cloud-native backend services for scale." },
            { id: "3", title: "Do you support existing products?", content: "Yes, we specialize in modernizing legacy architectures with new 3D-styled UI/UX layers." },
          ]}
        />
        <ContactCTA
          tag="Lets Collaborate"
          title="Build Your Next Vision"
          description="Contact us for a discovery meeting to discuss how we can integrate 3D technology into your next product."
          background={{ variant: "rotated-rays-animated" }}
          buttons={[
            { text: "Start Discovery", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
        <FooterBase
          logoText="BuildNest"
          copyrightText="© 2026 | BuildNest Agencies"
          columns={[
            {
              title: "Company",              items: [
                { label: "About", href: "#about" },
                { label: "Careers", href: "#careers" },
                { label: "Contact", href: "#contact" },
              ],
            },
            {
              title: "Services",              items: [
                { label: "3D Web Dev", href: "#" },
                { label: "Mobile Apps", href: "#" },
                { label: "Custom Software", href: "#" },
              ],
            },
            {
              title: "Socials",              items: [
                { label: "GitHub", href: "#" },
                { label: "LinkedIn", href: "#" },
                { label: "Behance", href: "#" },
              ],
            },
          ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}