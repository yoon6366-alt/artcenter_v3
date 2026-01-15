import React, { useEffect } from 'react';
import Header from '../../components/artcenter-v3/Header';
import HeroSection from '../../components/artcenter-v3/HeroSection';
import MegaCards from '../../components/artcenter-v3/MegaCards';
import CalendarSection from '../../components/artcenter-v3/CalendarSection';
import FacilitiesSection from '../../components/artcenter-v3/FacilitiesSection';
import ProgramsSection from '../../components/artcenter-v3/ProgramsSection';
import SpacesSection from '../../components/artcenter-v3/SpacesSection';
import NewsSection from '../../components/artcenter-v3/NewsSection';
import Footer from '../../components/artcenter-v3/Footer';
import FloatingChatbot from '../../components/artcenter-v3/FloatingChatbot';
import '../../styles/artcenter-v3.css';

export default function Home() {
  useEffect(() => {
    document.body.classList.add('artcenter-v3-page');
    return () => {
      document.body.classList.remove('artcenter-v3-page');
    };
  }, []);

  return (
    <div className="artcenter-wrapper">
      <Header />
      <main>
        {/* 통배너 + 우측 메가카드 */}
        <section className="hero-section-v2">
          <HeroSection />
          <MegaCards />
        </section>
        {/* 이번주에 즐기는 - 배너 바로 아래 */}
        <CalendarSection />
        <FacilitiesSection />
        <ProgramsSection />
        <SpacesSection />
        <NewsSection />
      </main>
      <Footer />
      <FloatingChatbot />
    </div>
  );
}
