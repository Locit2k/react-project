import React from 'react';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, page: string) => {
    e.preventDefault();
    setCurrentPage(page);
  };

  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo-section" style={{ cursor: 'pointer' }} onClick={() => setCurrentPage('home')}>
          <span className="logo-icon">🚀</span>
          <span className="logo-text">Loc<span className="accent-text">React</span></span>
        </div>
        <nav className="nav-menu">
          <a
            href="#home"
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={(e) => handleNavClick(e, 'home')}
          >
            Trang chủ
          </a>
          <a href="#features" className="nav-link" onClick={() => setCurrentPage('home')}>Tính năng</a>
          <a href="#about" className="nav-link" onClick={() => setCurrentPage('home')}>Giới thiệu</a>
          <a
            href="#contact"
            className={`nav-link ${currentPage === 'contract' ? 'active' : ''}`}
            onClick={(e) => handleNavClick(e, 'contract')}
          >
            Liên hệ
          </a>
        </nav>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => setCurrentPage('contract')}>Liên hệ ngay</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
