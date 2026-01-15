import React, { useRef } from 'react';

// 행사·축제·교육 데이터 (공연 제외)
const eventsData = [
  {
    id: 1,
    type: '행사',
    venue: '평택아트센터',
    title: '2026 신년음악회: 희망의 서곡',
    description: '새해를 여는 감동의 클래식 공연, 평택시립교향악단과 함께하는 특별한 밤',
    startDate: '2026.01.22',
    endDate: '2026.02.06'
  },
  {
    id: 2,
    type: '축제',
    venue: '남부문화예술회관',
    title: '평택 겨울 문화축제',
    description: '다양한 공연과 체험이 가득한 시민 참여형 문화축제입니다.',
    startDate: '2026.01.25',
    endDate: '2026.01.31'
  },
  {
    id: 3,
    type: '교육',
    venue: '서부문화예술회관',
    title: '어린이 창작교실: 나만의 그림책',
    description: '아이들의 창의력과 예술 감각을 키워주는 체험형 교육 프로그램입니다.',
    startDate: '2026.01.25',
    endDate: '2026.03.31'
  },
  {
    id: 4,
    type: '축제',
    venue: '북부문화예술회관',
    title: '전통문화 한마당',
    description: '우리 전통문화의 아름다움을 체험하고 즐길 수 있는 축제입니다.',
    startDate: '2026.02.01',
    endDate: '2026.02.03'
  },
  {
    id: 5,
    type: '행사',
    venue: '평택아트센터',
    title: '시민과 함께하는 문화의 날',
    description: '다양한 문화예술 체험과 공연을 즐길 수 있는 특별한 날입니다.',
    startDate: '2026.02.14',
    endDate: '2026.02.15'
  },
  {
    id: 6,
    type: '교육',
    venue: '안정리예술인광장',
    title: '성인 미술교실: 수채화 입문',
    description: '초보자도 쉽게 배울 수 있는 수채화 기초 교육 프로그램입니다.',
    startDate: '2026.02.01',
    endDate: '2026.04.30'
  },
  {
    id: 7,
    type: '체험',
    venue: '한국소리터',
    title: '전통악기 체험: 가야금 연주하기',
    description: '우리나라 전통악기 가야금을 직접 연주해볼 수 있는 체험 프로그램입니다.',
    startDate: '2026.01.15',
    endDate: '2026.12.31'
  },
  {
    id: 8,
    type: '체험',
    venue: '남부문화예술회관',
    title: '도자기 만들기 체험',
    description: '직접 도자기를 만들어보는 핸즈온 체험 프로그램입니다.',
    startDate: '2026.02.01',
    endDate: '2026.11.30'
  },
  {
    id: 9,
    type: '행사',
    venue: '서부문화예술회관',
    title: '청년 예술가 네트워킹 데이',
    description: '지역 청년 예술가들의 교류와 협업을 위한 네트워킹 행사입니다.',
    startDate: '2026.02.10',
    endDate: '2026.02.10'
  },
  {
    id: 10,
    type: '축제',
    venue: '평택아트센터',
    title: '봄맞이 문화축제 2026',
    description: '시민과 함께하는 다양한 문화예술 체험 프로그램입니다.',
    startDate: '2026.03.15',
    endDate: '2026.03.20'
  }
];

// 타입별 색상
const getTypeColor = (type) => {
  switch(type) {
    case '행사': return '#1976d2';
    case '축제': return '#30687e';
    case '교육': return '#554ab4';
    case '체험': return '#7b1fa2';
    default: return '#616161';
  }
};

const ProgramsSection = () => {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  return (
    <section className="section section-programs-v3">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="en">Events & Education</span>
            <span className="ko">
              <img src="/images/artcenter/section-icon.png" alt="" className="section-icon" />
              행사·축제·교육
            </span>
          </h2>
          <a href="#" className="more-link">
            <span>더보기</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </a>
        </div>

        {/* 텍스트 카드 슬라이더 (이미지 없음) */}
        <div className="programs-slider-wrapper-v3">
          <button className="programs-arrow prev" onClick={scrollLeft}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>

          <div className="programs-slider-v3" ref={sliderRef}>
            {eventsData.map((event) => (
              <a key={event.id} href="#" className="programs-text-card">
                <span 
                  className="card-type-badge"
                  style={{ backgroundColor: getTypeColor(event.type) }}
                >
                  {event.type}
                </span>
                <div className="card-content">
                  <span className="card-venue">{event.venue}</span>
                  <h4 className="card-title">{event.title}</h4>
                  <p className="card-desc">{event.description}</p>
                  <span className="card-date">{event.startDate} ~ {event.endDate}</span>
                </div>
              </a>
            ))}
          </div>

          <button className="programs-arrow next" onClick={scrollRight}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
