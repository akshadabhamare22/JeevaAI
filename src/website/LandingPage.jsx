import { useEffect } from 'react';

// Website styles (all scoped to .ravan-site, so they never touch the app's own pages)
import './styles/variables.css';
import './styles/global.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/animations.css';
import './styles/demo.css';
import './styles/responsive.css';

import ScrollProgress from './components/layout/ScrollProgress';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import TryDemoSection from './sections/TryDemoSection';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import LiveCallDemoSection from './sections/LiveCallDemoSection';
import DashboardPreviewSection from './sections/DashboardPreviewSection';
import FeaturesSection from './sections/FeaturesSection';
import AgentBuilderSection from './sections/AgentBuilderSection';
import IndustriesSection from './sections/IndustriesSection';
import HowItWorksSection from './sections/HowItWorksSection';
import LanguagesSection from './sections/LanguagesSection';
import SecuritySection from './sections/SecuritySection';
import CampaignsSection from './sections/CampaignsSection';
import FAQSection from './sections/FAQSection';
import CTASection from './sections/CTASection';

const TITLE = 'JeevaAI – Voice AI infrastructure';

export default function LandingPage() {
  // Smooth in-page anchors + page title, restored when the visitor leaves the landing page.
  useEffect(() => {
    const html = document.documentElement;
    const prev = { behavior: html.style.scrollBehavior, pad: html.style.scrollPaddingTop, title: document.title };
    html.style.scrollBehavior = 'smooth';
    html.style.scrollPaddingTop = '72px';
    document.title = TITLE;
    return () => {
      html.style.scrollBehavior = prev.behavior;
      html.style.scrollPaddingTop = prev.pad;
      document.title = prev.title;
    };
  }, []);

  return (
    <div className="ravan-site">
      <ScrollProgress />
      <Navbar />
      <main>
        
        <HeroSection />
        <MarqueeSection />
        <LiveCallDemoSection />
        <TryDemoSection />
        <DashboardPreviewSection />
        <FeaturesSection />
        <AgentBuilderSection />
        <IndustriesSection />
        <HowItWorksSection />
        <LanguagesSection />
        <SecuritySection />
        <CampaignsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
