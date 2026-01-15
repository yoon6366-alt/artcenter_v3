import React, { useState, useRef } from 'react';

const facilities = [
  { 
    category: 'artcenter',
    location: '평택아트센터',
    title: '상호: 무한변주 - 현대미술의 새로운 해석', 
    description: '다양한 장르의 현대미술 작품을 통해 무한한 예술적 가능성을 탐구합니다.',
    date: '2026.01.27 - 2026.03.29', 
    image: '/images/artcenter/facility1.jpg' 
  },
  { 
    category: 'south',
    location: '남부문화예술회관',
    title: '빛의 향연: 몰입형 미디어아트 특별전', 
    description: '최첨단 미디어 기술과 예술의 만남, 오감을 자극하는 체험형 전시입니다.',
    date: '2026.01.10 - 2026.02.28', 
    image: '/images/artcenter/facility2.jpg' 
  },
  { 
    category: 'west',
    location: '서부문화예술회관',
    title: '청년작가 초대전: 내일을 그리다', 
    description: '평택 출신 신진 작가들의 참신하고 실험적인 작품을 만나보세요.',
    date: '2025.12.01 - 2026.02.28', 
    image: '/images/artcenter/facility3.jpg' 
  },
  { 
    category: 'north',
    location: '북부문화예술회관',
    title: '올해의 작가상 2025 수상작 특별전', 
    description: '2025년 올해의 작가상 수상자들의 대표작을 한자리에서 감상할 수 있습니다.',
    date: '2025.08.29 - 2026.02.01', 
    image: '/images/artcenter/facility4.jpg' 
  },
  { 
    category: 'anjungli',
    location: '안정리예술인광장',
    title: '평택의 빛: 지역작가 10인의 시선', 
    description: '평택의 아름다운 풍경과 일상을 담은 지역 작가들의 작품전입니다.',
    date: '2026.02.01 - 2026.04.30', 
    image: '/images/artcenter/facility5.jpg' 
  },
  { 
    category: 'soriter',
    location: '한국소리터',
    title: '청년예술가 기획전시: 소리와 빛의 교향',
    description: '음악과 시각예술의 융합, 새로운 형태의 복합 예술 공연입니다.',
    date: '2026.01.15 - 2026.03.15', 
    image: '/images/artcenter/facility6.jpg' 
  },
  { 
    category: 'artcenter',
    location: '평택아트센터',
    title: '클래식 명화 특별전: 인상주의의 거장들',
    description: '모네, 르누아르, 드가 등 인상주의 거장들의 복제 명화 100선을 만나보세요.',
    date: '2026.03.01 - 2026.05.31', 
    image: '/images/artcenter/facility1.jpg' 
  },
  { 
    category: 'west',
    location: '서부문화예술회관',
    title: '디지털 아트 페스티벌 2026',
    description: 'AI와 예술의 만남, 미래 예술의 새로운 가능성을 제시합니다.',
    date: '2026.04.01 - 2026.04.30', 
    image: '/images/artcenter/facility2.jpg' 
  },
];

const tabs = [
  { id: 'all', label: '전체' },
  { id: 'artcenter', label: '평택아트센터' },
  { id: 'south', label: '남부문화예술회관' },
  { id: 'west', label: '서부문화예술회관' },
  { id: 'north', label: '북부문화예술회관' },
  { id: 'anjungli', label: '안정리예술인광장' },
  { id: 'soriter', label: '한국소리터' },
];

const FacilitiesSection = () => {
  const [activeTab, setActiveTab] = useState('all');
  const sliderRef = useRef(null);

  const filteredFacilities = activeTab === 'all' 
    ? facilities 
    : facilities.filter(f => f.category === activeTab);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 300;
      sliderRef.current.scrollBy({
        left: direction === 'prev' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="section section-facilities">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="en">Performance & Exhibition</span>
            <span className="ko">
              <img src="/images/artcenter/section-icon.png" alt="" className="section-icon" />
              공연·전시
            </span>
          </h2>
          <a href="#" className="more-link">
            <span>전체일정 보기</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </a>
        </div>
        
        {/* 카테고리 탭 */}
        <div className="facility-tabs">
          {tabs.map(tab => (
            <button 
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              data-category={tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        {/* 가로 스크롤 카드 */}
        <div className="facility-slider-wrapper">
          <button className="slider-arrow prev" aria-label="이전" onClick={() => scroll('prev')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <div className="facility-slider" ref={sliderRef}>
            {filteredFacilities.map((f, index) => (
              <article key={index} className="facility-card" data-category={f.category}>
                <a href="#">
                  <div className="card-image">
                    <img 
                      src={f.image} 
                      alt={f.title}
                      onError={e => e.target.src='/images/fallback.svg'}
                    />
                  </div>
                  <div className="card-info">
                    <span className="location">{f.location}</span>
                    <h3>{f.title}</h3>
                    {f.description && <p className="description">{f.description}</p>}
                    <p className="date">{f.date}</p>
                  </div>
                </a>
              </article>
            ))}
          </div>
          <button className="slider-arrow next" aria-label="다음" onClick={() => scroll('next')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;
