import React from 'react';

const news = [
  { title: '2026년 평택시문화재단 신년 인사', date: '2026.01.01', tag: '공지' },
  { title: '2026년 상반기 채용 공고', date: '2026.01.05', tag: '채용' },
  { title: '시민 문화축제 참가 신청 안내', date: '2026.01.08', tag: '행사' },
  { title: '1분기 문화예술교육 수강생 모집', date: '2026.01.10', tag: '교육' },
  { title: '평택아트센터 휴관일 안내', date: '2026.01.12', tag: '공지' },
  { title: '문화재단 봉사단 모집', date: '2026.01.13', tag: '채용' },
  { title: '설 연휴 공연 일정 안내', date: '2026.01.14', tag: '행사' },
  { title: '겨울방학 특별 프로그램 안내', date: '2026.01.15', tag: '교육' },
];

// 홍보배너 placeholder SVG 생성
const createBannerPlaceholder = (text, bgColor) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200">
    <rect fill="${bgColor}" width="320" height="200"/>
    <text x="160" y="105" text-anchor="middle" fill="#333" font-size="18" font-weight="bold" font-family="Arial, sans-serif">${text}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const NewsSection = () => (
  <section className="section section-news">
    <div className="container">
      <div className="section-header">
        <h2 className="section-title">
          <span className="en">News</span>
          <span className="ko">
            <img src="/images/artcenter/section-icon.png" alt="" className="section-icon" />
            PCCF 새소식
          </span>
        </h2>
        <a href="#" className="more-link">
          <span>더보기</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </a>
      </div>
      
      <div className="news-layout">
        {/* 좌측: 뉴스 리스트 4줄 x 2컬럼 = 8개 */}
        <div className="news-list">
          {news.map((n, index) => (
            <a key={index} href="#" className="news-item">
              <span className="news-tag">{n.tag}</span>
              <div className="news-content">
                <h3>{n.title}</h3>
                <time>{n.date}</time>
              </div>
            </a>
          ))}
        </div>
        
        {/* 우측: 홍보배너 2개 */}
        <div className="news-banners">
          <a href="#" className="promo-banner">
            <img 
              src="/images/artcenter/promo-banner1.jpg"
              alt="2026 신년음악회 홍보배너"
              onError={(e) => { e.target.src = createBannerPlaceholder('2026 신년음악회', '#f7f2c9'); }}
            />
            <span className="banner-text">평택시문화재단 PCCF 소개</span>
          </a>
          <a href="#" className="promo-banner">
            <img 
              src="/images/artcenter/promo-banner2.jpg"
              alt="문화예술 아카데미 홍보배너"
              onError={(e) => { e.target.src = createBannerPlaceholder('문화예술 아카데미', '#acc2d8'); }}
            />
            <span className="banner-text">문화예술 아카데미</span>
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default NewsSection;
