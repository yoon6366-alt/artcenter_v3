import React, { useState, useEffect } from 'react';

const slides = [
  {
    image: '/images/artcenter/hero-bg.jpg',
    label: 'EXHIBITION',
    title: '2026 신년 기획전',
    subtitle: '새로운 시작, 예술로 여는 희망의 한 해',
    date: '2026.01.15 - 03.15'
  },
  {
    image: '/images/artcenter/performance1.jpg',
    label: 'PERFORMANCE',
    title: '신년음악회',
    subtitle: '평택시립교향악단과 함께하는 감동의 무대',
    date: '2026.01.20 - 02.28'
  },
  {
    image: '/images/artcenter/performance2.jpg',
    label: 'EVENT',
    title: '시민문화축제',
    subtitle: '모두가 하나 되는 평택시민의 날',
    date: '2026.02.01'
  }
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (direction) => {
    if (direction === 'prev') {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    } else {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }
  };

  return (
    <div className="hero-full-banner">
      {/* 메인 배너 슬라이더 */}
      <div className="hero-slider-full">
        {slides.map((slide, index) => (
          <div 
            key={index} 
            className={`slide-full ${index === currentSlide ? 'active' : ''}`}
          >
            <div className="slide-bg" style={{ backgroundImage: `url(${slide.image})` }}></div>
            <div className="slide-overlay"></div>
            <div className="slide-content-center">
              <span className="slide-label">{slide.label}</span>
              <h2 className="slide-title-large">{slide.title}</h2>
              {slide.subtitle && <p className="slide-subtitle">{slide.subtitle}</p>}
              <p className="slide-date">{slide.date}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 슬라이더 컨트롤 */}
      <div className="slider-controls-full">
        <button className="slider-btn prev" aria-label="이전" onClick={() => goToSlide('prev')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <div className="slider-pagination">
          <span className="current">{String(currentSlide + 1).padStart(2, '0')}</span>
          <span className="divider">/</span>
          <span className="total">{String(slides.length).padStart(2, '0')}</span>
        </div>
        <button className="slider-btn next" aria-label="다음" onClick={() => goToSlide('next')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

    </div>
  );
};

export default HeroSection;
