import React, { useState } from 'react';
// 若项目配置了路由，推荐引入 useNavigate 替代 window.location
// import { useNavigate } from 'react-router-dom';

const LetterMenu: React.FC = () => {
  // const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLetterClick = (targetUrl: string) => {
    // 触发 CSS 动画的状态
    setIsOpen(true); 

    // 设定 5000 毫秒（5秒）的定时器
    setTimeout(() => {
      window.location.href = targetUrl; // 或者使用 navigate(targetUrl) 实现无刷新跳转
    }, 5000);
  };

  return (
    <div className={`crossword-container ${isOpen ? 'is-open' : ''}`}>
      {/* 在此构建字母 Y-A-N-G 的结构 */}
      <div 
        className="crossword__letter" 
        onClick={() => handleLetterClick('/experience')} // 点击Y触发动画并等待跳转
      >
        Y
      </div>
      {/* 继续添加 A, N, G 对应的 div */}
    </div>
  );
};

export default LetterMenu;