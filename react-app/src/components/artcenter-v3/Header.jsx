import React, { useState, useEffect } from 'react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.pageYOffset > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="top-bar">
        <div className="container">
          <div className="top-links">
            <a href="#">로그인</a>
            <a href="#">회원가입</a>
            <a href="#">재단정보공개</a>
            <a href="#">인권경영</a>
            <a href="#">기부/제휴</a>
            <a href="#">1:1문의</a>
            <a href="#">아카이브</a>
            <a href="#">ENG</a>
          </div>
        </div>
      </div>
      
      <div className="main-header">
        <div className="container">
          <div className="header-content">
            <a href="/artcenter" className="logo">
              <img src="/images/artcenter/logo.png" alt="평택시문화재단" onError={(e) => { e.target.style.display = 'none'; }} />
              <span className="logo-text">평택시문화재단</span>
            </a>
            
            <nav className={`main-nav ${menuOpen ? 'active' : ''}`}>
              <ul>
                <li><a href="#">공연·전시</a></li>
                <li><a href="#">문화공간</a></li>
                <li><a href="#">아티스트</a></li>
                <li><a href="#">아카이브</a></li>
                <li><a href="#">커뮤니티</a></li>
                <li><a href="#">PCCF</a></li>
              </ul>
            </nav>
            
            <div className="header-actions">
              <button className={`menu-btn ${menuOpen ? 'active' : ''}`} aria-label="전체메뉴" onClick={() => setMenuOpen(!menuOpen)}>
                <span></span>
                <span></span>
                <span></span>
              </button>
              <button className="search-btn" aria-label="검색" onClick={() => alert('검색 기능은 준비 중입니다.')}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/>
                  <path d="M16 16L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
