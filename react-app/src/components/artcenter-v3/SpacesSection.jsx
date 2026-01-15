import React, { useState } from 'react';

const spacesData = [
  { 
    id: 'pyeongtaek',
    name: '평택아트센터', 
    image: '/images/artcenter/space-pyeongtaek.jpg'
  },
  { 
    id: 'nambu',
    name: '남부문화예술회관', 
    image: '/images/artcenter/space-nambu.jpg'
  },
  { 
    id: 'seobu',
    name: '서부문화예술회관', 
    image: '/images/artcenter/space-seobu.jpg'
  },
  { 
    id: 'bukbu',
    name: '북부문화예술회관', 
    image: '/images/artcenter/space-bukbu.jpg'
  },
  { 
    id: 'anjungri',
    name: '안정리예술인광장', 
    image: '/images/artcenter/space-anjungri.jpg'
  },
  { 
    id: 'soriter',
    name: '한국소리터', 
    image: '/images/artcenter/space-soriter.jpg'
  }
];

const SpacesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="section section-spaces-v3">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="en">Spaces</span>
            <span className="ko">
              <img src="/images/artcenter/section-icon.png" alt="" className="section-icon" />
              문화 예술 공간
            </span>
          </h2>
          <a href="#" className="more-link">
            <span>전체보기</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </a>
        </div>
        
        <div className="spaces-hover-layout">
          {/* 왼쪽 카테고리 리스트 */}
          <div className="spaces-category-list">
            {spacesData.map((space, index) => (
              <a 
                key={space.id}
                href="#" 
                className={`space-category-item ${activeIndex === index ? 'active' : ''}`}
                onMouseEnter={() => setActiveIndex(index)}
              >
                {space.name}
              </a>
            ))}
          </div>
          
          {/* 오른쪽 이미지 영역 */}
          <div className="spaces-image-area">
            <img 
              src={spacesData[activeIndex].image} 
              alt={spacesData[activeIndex].name}
              onError={e => e.target.src='/images/fallback.svg'}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpacesSection;
