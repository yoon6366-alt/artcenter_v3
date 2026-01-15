import React, { useState, useRef } from 'react';

const recommendedKeywords = ['신년음악회', '전시회', '체험프로그램', '문화축제', '어린이교실'];

// 행사 데이터
const eventsData = [
  {
    id: 1,
    type: '공연',
    venue: '서울시립과학관',
    title: '별빛축제 (별이 빛나는 밤)',
    description: '다양한 장르의 현대미술 작품을 통해 무한한 예술적 가능성을 탐구합니다.',
    startDate: '2026.01.22',
    endDate: '2026.02.06'
  },
  {
    id: 2,
    type: '축제',
    venue: '영등포문화재단',
    title: 'YDP창의예술교육공유축제',
    description: '최첨단 미디어 기술과 예술의 만남, 오감을 자극하는 체험형 전시입니다.',
    startDate: '2026.01.25',
    endDate: '2026.01.31'
  },
  {
    id: 3,
    type: '공연',
    venue: '서초문화재단',
    title: '서초서리풀 고음악 오디세이',
    description: '평택 출신 신진 작가들의 참신하고 실험적인 작품을 만나보세요.',
    startDate: '2026.01.25',
    endDate: '2026.01.31'
  },
  {
    id: 4,
    type: '축제',
    venue: '한성백제박물관',
    title: '2026 선사고대특별축제',
    description: '2025년 올해의 작가상 수상자들의 대표작을 한 자리에서 감상할 수 있습니다.',
    startDate: '2026.01.25',
    endDate: '2026.01.31'
  },
  {
    id: 5,
    type: '공연',
    venue: '중구문화재단',
    title: '뮤지컬 \'한복입은 남자\'',
    description: '평택의 아름다운 풍경과 일상을 담은 지역 작가들의 작품전입니다.',
    startDate: '2026.01.14',
    endDate: '2026.02.15'
  },
  {
    id: 6,
    type: '공연',
    venue: '종로문화재단',
    title: '2026 상주단체 청소년 신작',
    description: '신진 청소년 작가들의 신작 공연을 감상해보세요.',
    startDate: '2026.02.01',
    endDate: '2026.02.15'
  },
  {
    id: 7,
    type: '전시',
    venue: '평택아트센터 전시실',
    title: '상호: 무한변주 - 현대미술의 새로운 해석',
    description: '다양한 장르의 현대미술 작품을 통해 무한한 예술적 가능성을 탐구합니다.',
    startDate: '2026.01.27',
    endDate: '2026.03.29'
  },
  {
    id: 8,
    type: '전시',
    venue: '남부문화예술회관 전시실',
    title: '빛의 향연: 몰입형 미디어아트 특별전',
    description: '최첨단 미디어 기술과 예술의 만남, 오감을 자극하는 체험형 전시입니다.',
    startDate: '2026.01.10',
    endDate: '2026.02.28'
  },
  {
    id: 9,
    type: '전시',
    venue: '서부문화예술회관 전시실',
    title: '청년작가 초대전: 내일을 그리다',
    description: '평택 출신 신진 작가들의 참신하고 실험적인 작품을 만나보세요.',
    startDate: '2025.12.01',
    endDate: '2026.02.28'
  },
  {
    id: 10,
    type: '전시',
    venue: '북부문화예술회관 전시실',
    title: '올해의 작가상 2025 수상작 특별전',
    description: '2025년 올해의 작가상 수상자들의 대표작을 한 자리에서 감상할 수 있습니다.',
    startDate: '2025.08.29',
    endDate: '2026.02.01'
  },
  {
    id: 11,
    type: '전시',
    venue: '안정리예술인광장 갤러리',
    title: '평택의 빛: 지역작가 10인의 시선',
    description: '평택의 아름다운 풍경과 일상을 담은 지역 작가들의 작품전입니다.',
    startDate: '2026.02.01',
    endDate: '2026.04.30'
  },
  {
    id: 12,
    type: '축제',
    venue: '평택아트센터',
    title: '봄맞이 문화축제 2026',
    description: '시민과 함께하는 다양한 문화예술 체험 프로그램입니다.',
    startDate: '2026.03.15',
    endDate: '2026.03.20'
  },
  {
    id: 13,
    type: '교육',
    venue: '남부문화예술회관',
    title: '어린이 예술교실 - 창의력 쑥쑥',
    description: '아이들의 창의력과 예술 감각을 키워주는 체험형 교육 프로그램입니다.',
    startDate: '2026.02.01',
    endDate: '2026.06.30'
  },
  {
    id: 14,
    type: '교육',
    venue: '서부문화예술회관',
    title: '성인 미술교실 - 수채화 입문',
    description: '성인을 위한 수채화 기초 교육 프로그램입니다.',
    startDate: '2026.03.01',
    endDate: '2026.05.31'
  },
  {
    id: 15,
    type: '체험',
    venue: '한국소리터',
    title: '전통악기 체험 - 가야금 연주하기',
    description: '우리나라 전통악기 가야금을 직접 연주해볼 수 있는 체험 프로그램입니다.',
    startDate: '2026.01.15',
    endDate: '2026.12.31'
  },
  {
    id: 16,
    type: '체험',
    venue: '안정리예술인광장',
    title: '도자기 만들기 체험',
    description: '직접 도자기를 만들어보는 핸즈온 체험 프로그램입니다.',
    startDate: '2026.02.01',
    endDate: '2026.11.30'
  }
];

const periodOptions = ['이번주', '다음주', '이번달', '다음달', '전체'];
const categoryTabs = ['공연', '전시', '축제', '교육', '체험'];

const CalendarSection = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('이번주');
  const [selectedCategory, setSelectedCategory] = useState('축제');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const sliderRef = useRef(null);

  // 카테고리(타입)별 필터링
  const filteredEvents = eventsData.filter(event => 
    selectedCategory === '전체' ? true : event.type === selectedCategory
  );

  // 타입별 색상
  const getTypeColor = (type) => {
    switch(type) {
      case '공연': return '#374dcc';
      case '축제': return '#39a7c9';
      case '전시': return '#1565c0';
      case '교육': return '#29e6ec';
      case '체험': return '#273faa';
      default: return '#616161';
    }
  };

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    <section className="calendar-text-section">
      <div className="container">
        {/* 상단 타이틀 영역 */}
        <div className="calendar-header">
          {/* 기간 드롭다운 */}
          <div className="period-selector">
            <button 
              className="period-dropdown-btn"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <span className="period-text-highlight">{selectedPeriod}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M6 9L12 15L18 9" stroke="#265bbd" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            {isDropdownOpen && (
              <ul className="period-dropdown">
                {periodOptions.map(option => (
                  <li 
                    key={option}
                    className={selectedPeriod === option ? 'active' : ''}
                    onClick={() => {
                      setSelectedPeriod(option);
                      setIsDropdownOpen(false);
                    }}
                  >
                    {option}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <span className="calendar-label">에 즐기는</span>
          <button 
            className={`calendar-location ${selectedCategory === '전체' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('전체')}
          >
            평택
          </button>

          {/* 카테고리 탭 */}
          <div className="calendar-tabs">
            {categoryTabs.map(tab => (
              <button
                key={tab}
                className={`calendar-tab ${selectedCategory === tab ? 'active' : ''}`}
                onClick={() => setSelectedCategory(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* 텍스트 카드 슬라이더 */}
        <div className="calendar-slider-wrapper">
          <button className="calendar-arrow prev" onClick={scrollLeft}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>

          <div className="calendar-slider" ref={sliderRef}>
            {filteredEvents.map((event) => (
              <a key={event.id} href="#" className="calendar-text-card">
                <span 
                  className="card-type"
                  style={{ color: getTypeColor(event.type) }}
                >
                  {event.type}
                </span>
                <span className="card-venue">{event.venue}</span>
                <h4 className="card-title">{event.title}</h4>
                <span className="card-date">{event.startDate} ~ {event.endDate}</span>
              </a>
            ))}
          </div>

          <button className="calendar-arrow next" onClick={scrollRight}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* 검색창 */}
        <div className="calendar-search-area">
          <form className="calendar-search-form" onSubmit={(e) => e.preventDefault()}>
            <div className="search-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="#666" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <input 
              type="text" 
              className="calendar-search-input"
              placeholder="찾으시는 공연, 전시, 프로그램을 검색해보세요"
            />
            <button type="submit" className="calendar-search-btn">
              검색
            </button>
          </form>
          <div className="recommended-keywords">
            <span className="keyword-label">추천검색어 :</span>
            {recommendedKeywords.map((keyword, idx) => (
              <a key={idx} href="#" className="keyword-tag">{keyword}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CalendarSection;
