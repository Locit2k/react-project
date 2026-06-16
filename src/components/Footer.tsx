import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>Loc<span className="accent-text">React</span></h3>
          <p>Xây dựng các ứng dụng web thế hệ mới với hiệu năng tối đa và trải nghiệm người dùng tuyệt vời.</p>
        </div>
        <div className="footer-links">
          <div className="link-group">
            <h4>Liên kết nhanh</h4>
            <ul>
              <li><a href="#home">Trang chủ</a></li>
              <li><a href="#features">Tính năng</a></li>
              <li><a href="#about">Giới thiệu</a></li>
            </ul>
          </div>
          <div className="link-group">
            <h4>Hỗ trợ</h4>
            <ul>
              <li><a href="#faq">Câu hỏi thường gặp</a></li>
              <li><a href="#policy">Chính sách bảo mật</a></li>
              <li><a href="#terms">Điều khoản sử dụng</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} LocReact. Tất cả quyền được bảo lưu. Thiết kế bởi Lộc.</p>
      </div>
    </footer>
  );
};

export default Footer;
