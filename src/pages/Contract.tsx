import React from 'react';
import ContractUsForm from '../components/ContractUsForm';

const Contract: React.FC = () => {
  return (
    <div className="contract-page">
      <div className="contract-bg-glow"></div>
      <div className="contract-content">
        <div className="section-header">
          <div className="badge-wrapper">
            <span className="tech-badge">Hỗ trợ 24/7</span>
          </div>
          <h1 className="hero-title">
            Kết nối với <span className="gradient-text">chúng tôi</span>
          </h1>
          <p className="section-subtitle">
            Vui lòng điền đầy đủ các thông tin bên dưới, biểu mẫu sử dụng công nghệ kiểm tra dữ liệu đầu vào Yup Validator trước khi gửi đi.
          </p>
        </div>

        <div className="form-card-wrapper">
          <ContractUsForm />
        </div>
      </div>
    </div>
  );
};

export default Contract;
