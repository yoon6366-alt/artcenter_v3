import React from 'react';

const cards = [
  { 
    label: '평택아트센터', 
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ), 
    link: '#' 
  },
  { 
    label: '티켓예매', 
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 10H21" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ), 
    link: '#' 
  },
  { 
    label: '대관신청', 
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M3 21H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M5 21V7L12 3L19 7V21" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M9 21V15H15V21" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ), 
    link: '#' 
  },
  { 
    label: '교육신청', 
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M4 19.5V4.5C4 3.67 4.67 3 5.5 3H18.5C19.33 3 20 3.67 20 4.5V19.5C20 20.33 19.33 21 18.5 21H5.5C4.67 21 4 20.33 4 19.5Z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 7H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M8 11H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M8 15H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ), 
    link: '#' 
  },
];

const MegaCards = () => (
  <aside className="mega-cards">
    {cards.map((card) => (
      <a key={card.label} href={card.link} className="mega-card">
        <div className="card-icon">
          {card.icon}
        </div>
        <div className="card-text">
          <span className="card-title">{card.label}</span>
        </div>
      </a>
    ))}
  </aside>
);

export default MegaCards;
