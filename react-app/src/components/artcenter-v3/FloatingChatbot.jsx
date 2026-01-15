import React, { useState } from 'react';

const FloatingChatbot = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="floating-chatbot"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button className="chatbot-btn" aria-label="챗봇 상담">
        <img 
          src="/images/artcenter/chatbot.png" 
          alt="챗봇"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        {/* 이미지 없을 때 기본 아이콘 */}
        <div className="chatbot-fallback" style={{ display: 'none' }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C13.41 22 14.75 21.69 15.97 21.14L22 22L20.86 16.03C21.59 14.75 22 13.41 22 12C22 6.48 17.52 2 12 2Z" stroke="currentColor" strokeWidth="2" fill="none"/>
            <circle cx="8" cy="12" r="1.5" fill="currentColor"/>
            <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
            <circle cx="16" cy="12" r="1.5" fill="currentColor"/>
          </svg>
        </div>
      </button>
      {isHovered && (
        <div className="chatbot-tooltip">
          무엇이든 물어보세요!
        </div>
      )}
    </div>
  );
};

export default FloatingChatbot;
