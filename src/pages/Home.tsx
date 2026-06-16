import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-glow"></div>
        <div className="hero-content">
          <div className="badge-wrapper">
            <span className="tech-badge">React & Vite v5 & TS</span>
          </div>
          <h1 className="hero-title">
            Chào mừng bạn đến với <br />
            <span className="gradient-text">dự án React của Lộc</span>
          </h1>
          <p className="hero-description">
            Một không gian ứng dụng web hiện đại được phát triển với tốc độ cực nhanh, giao diện tối giản tinh tế cùng hiệu ứng chuyển động mượt mà.
          </p>
          <div className="hero-buttons">
            <a href="#features" className="btn btn-primary btn-lg">Khám phá tính năng</a>
            <a href="#github" className="btn btn-secondary btn-lg">Xem tài liệu</a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2 className="section-title">Các Điểm Nổi Bật</h2>
          <p className="section-subtitle">Dự án được xây dựng dựa trên những công nghệ và xu hướng thiết kế hàng đầu</p>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚛️</div>
            <h3>React JS</h3>
            <p>Xây dựng giao diện hướng thành phần linh hoạt, tái sử dụng cao và cập nhật UI cực nhanh với Virtual DOM.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Vite Bundler</h3>
            <p>Khởi động máy chủ phát triển gần như ngay lập tức và tối ưu hóa đóng gói sản phẩm hoàn hảo.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Modern UI/UX</h3>
            <p>Thiết kế Responsive, phong cách Glassmorphism sang trọng, màu sắc hài hòa và hỗ trợ chế độ giao diện cao cấp.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
