import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';

interface FormCheckboxProps {
  name: string;
  label: string;
  details?: string[];
}

export const FormCheckbox: React.FC<FormCheckboxProps> = ({ name, label, details }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const [isExpanded, setIsExpanded] = useState(false);

  const errorMessage = errors[name]?.message as string | undefined;

  const toggleExpand = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsExpanded(!isExpanded);
  };

  return (
    <div className={`form-control-checkbox ${errorMessage ? 'has-error' : ''}`}>
      <div className="checkbox-row">
        <label className="checkbox-container">
          <input
            type="checkbox"
            id={name}
            className={`form-checkbox-field ${errorMessage ? 'input-error' : ''}`}
            {...register(name)}
          />
          <span className="checkbox-label-text">{label}</span>
        </label>
        {details && details.length > 0 && (
          <button type="button" className="btn-expand-terms" onClick={toggleExpand}>
            {isExpanded ? 'Thu gọn' : 'Xem chi tiết'}
          </button>
        )}
      </div>

      {isExpanded && details && details.length > 0 && (
        <div className="terms-detail-panel">
          <p className="terms-detail-title">Chi tiết các điều khoản:</p>
          <ol className="terms-list">
            {details.map((detail, idx) => (
              <li key={idx}>{detail}</li>
            ))}
          </ol>
        </div>
      )}

      {errorMessage && <span className="error-message checkbox-error">{errorMessage}</span>}
    </div>
  );
};
export default FormCheckbox;
