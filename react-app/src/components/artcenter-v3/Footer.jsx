import React from 'react';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-top">
        <div className="footer-logo">
          <img src="/images/artcenter/logo-white.png" alt="평택시문화재단" onError={(e) => { e.target.style.display = 'none'; }} />
        </div>
        <div className="footer-links">
          <a href="#">개인정보처리방침</a>
          <a href="#">이용약관</a>
          <a href="#">이메일무단수집거부</a>
        </div>
      </div>
      <div className="footer-bottom">
        <address>
          (우)17711 경기도 평택시 평택로 123 평택시문화재단<br/>
          대표전화 031-123-4567 | 팩스 031-123-4568 | 이메일 info@ptcf.or.kr
          <p className="copyright">© 2026 Pyeongtaek Culture Foundation. All Rights Reserved.</p>
        </address>
        <div className="social-links">
          <a href="#" aria-label="페이스북">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>
          <a href="#" aria-label="인스타그램">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="2" width="20" height="20" rx="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="18" cy="6" r="1"/>
            </svg>
          </a>
          <a href="#" aria-label="유튜브">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23 9.5a5 5 0 0 0-5-5H6a5 5 0 0 0-5 5v5a5 5 0 0 0 5 5h12a5 5 0 0 0 5-5v-5zm-14 7v-9l6 4.5-6 4.5z"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
