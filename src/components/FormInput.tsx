import React from 'react';
import { useFormContext } from 'react-hook-form';

interface FormInputProps {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
}

export const FormInput: React.FC<FormInputProps> = ({
  name,
  label,
  type = 'text',
  placeholder,
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const errorMessage = errors[name]?.message as string | undefined;

  return (
    <div className={`form-control ${errorMessage ? 'has-error' : ''}`}>
      <label htmlFor={name} className="form-label">
        {label}
      </label>
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        className={`form-input-field ${errorMessage ? 'input-error' : ''}`}
        {...register(name)}
      />
      {errorMessage && <span className="error-message">{errorMessage}</span>}
    </div>
  );
};
