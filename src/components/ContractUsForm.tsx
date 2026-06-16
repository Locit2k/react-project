import React, { useEffect, useRef } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { FormInput } from './FormInput';
import { FormCheckbox } from './FormCheckbox';

// 1. Khai báo Validators (Yup Schema)
const phoneRegExp = /^(0[3|5|7|8|9])+([0-9]{8})\b$/;

const schema = yup.object().shape({
  fullName: yup
    .string()
    .required('Họ và tên là bắt buộc')
    .min(2, 'Họ và tên phải có ít nhất 2 ký tự'),
  email: yup
    .string()
    .required('Email là bắt buộc')
    .email('Định dạng email không hợp lệ'),
  phone: yup
    .string()
    .required('Số điện thoại là bắt buộc')
    .matches(phoneRegExp, 'Số điện thoại Việt Nam không hợp lệ (ví dụ: 0912345678)'),
  agreeTerms1: yup.boolean(),
  agreeTerms2: yup.boolean(),
  agreeTerms3: yup.boolean(),
  agreeTerms4: yup.boolean(),
  agreeAll: yup.boolean(),
});

// Định nghĩa Interface cho Form Data
interface IFormInput {
  fullName: string;
  email: string;
  phone: string;
  agreeTerms1: boolean;
  agreeTerms2: boolean;
  agreeTerms3: boolean;
  agreeTerms4: boolean;
  agreeAll: boolean;
  termsError?: boolean;
}

const ContractUsForm: React.FC = () => {
  // 2. Binding validator với useForm
  const methods = useForm<IFormInput>({
    resolver: yupResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      agreeTerms1: false,
      agreeTerms2: false,
      agreeTerms3: false,
      agreeTerms4: false,
      agreeAll: false,
    },
    mode: 'all',
  });

  const { watch, setValue, setError, clearErrors, formState: { errors } } = methods;

  const agreeTerms1 = watch('agreeTerms1');
  const agreeTerms2 = watch('agreeTerms2');
  const agreeTerms3 = watch('agreeTerms3');
  const agreeAll = watch('agreeAll');

  const prevAgreeAll = useRef(agreeAll);

  // Khi click vào checkbox "Đồng ý tất cả" -> tự động check/uncheck cả 3 checkbox con
  useEffect(() => {
    if (prevAgreeAll.current !== agreeAll) {
      setValue('agreeTerms1', agreeAll);
      setValue('agreeTerms2', agreeAll);
      setValue('agreeTerms3', agreeAll);
      prevAgreeAll.current = agreeAll;
    }
  }, [agreeAll, setValue]);

  // Khi bất kỳ checkbox con nào thay đổi -> cập nhật trạng thái của checkbox "Đồng ý tất cả"
  useEffect(() => {
    const allChecked = agreeTerms1 && agreeTerms2 && agreeTerms3;
    if (agreeAll !== allChecked) {
      setValue('agreeAll', allChecked);
      prevAgreeAll.current = allChecked;
    }
    // Xoá lỗi nhóm điều khoản ngay khi user tích chọn agreeTerms1 hoặc agreeTerms2
    if (agreeTerms1 || agreeTerms2) {
      clearErrors('termsError');
    }
  }, [agreeTerms1, agreeTerms2, agreeTerms3, agreeAll, setValue, clearErrors]);

  const onSubmit = (data: IFormInput) => {
    // Kiểm tra rule validator nhóm checkbox trước khi xử lý dữ liệu
    if (!data.agreeTerms1 && !data.agreeTerms2) {
      setError('termsError', {
        type: 'manual',
        message: 'Vui lòng đồng ý với các điều khoản',
      });
      return;
    }
    console.log('Dữ liệu biểu mẫu hợp lệ chuẩn bị gửi đi:', data);
    alert(`Gửi thành công!\nHọ và tên: ${data.fullName}\nEmail: ${data.email}\nSố điện thoại: ${data.phone}\nĐã đồng ý điều khoản.`);
    methods.reset();
  };

  return (
    // 3. Truyền Form Methods qua Context dùng FormProvider
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="contract-form-container">
        {/* 4. Binding Components với Validators */}
        <FormInput
          name="fullName"
          label="Họ và tên"
          placeholder="Nhập họ và tên của bạn"
        />

        <FormInput
          name="email"
          label="Email liên hệ"
          type="email"
          placeholder="example@gmail.com"
        />

        <FormInput
          name="phone"
          label="Số điện thoại"
          type="tel"
          placeholder="09xxxxxxxx"
        />

        <div className="terms-group" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '0.5rem' }}>
          <p className="terms-group-title" style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-primary)', textAlign: 'left' }}>
            Điều khoản và Chính sách
          </p>

          <FormCheckbox
            name="agreeAll"
            label="Đồng ý với tất cả điều khoản bên dưới"
          />

          <div className="terms-sub-list" style={{ paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderLeft: '1px solid var(--glass-border)' }}>
            <FormCheckbox
              name="agreeTerms1"
              label="Đồng ý với Điều khoản 1"
              details={[
                "Chi tiết điều khoản 1.1.",
                "Chi tiết điều khoản 1.2.",
                "Chi tiết điều khoản 1.3."
              ]}
            />

            <FormCheckbox
              name="agreeTerms2"
              label="Đồng ý với Điều khoản 2"
              details={[
                "Chi tiết điều khoản 2.1.",
                "Chi tiết điều khoản 2.2.",
                "Chi tiết điều khoản 2.3."
              ]}
            />

            <FormCheckbox
              name="agreeTerms3"
              label="Đồng ý với Điều khoản 3"
              details={[
                "Chi tiết điều khoản 3.1.",
                "Chi tiết điều khoản 3.2.",
                "Chi tiết điều khoản 3.3."
              ]}
            />
          </div>

          <FormCheckbox
            name="agreeTerms4"
            label="Đồng ý với Điều khoản 4"
          />
        </div>

        {/* Lỗi chung khi chưa tích chọn agreeTerms1 hoặc agreeTerms2 */}
        {errors.termsError && (
          <div className="error-message" style={{ textAlign: 'center', margin: '0.5rem 0', display: 'block', fontSize: '0.9rem', fontWeight: '500' }}>
            {errors.termsError.message as string}
          </div>
        )}

        {/* 5. Sử dụng nút Submit trong Container */}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary btn-submit">
            Gửi thông tin liên hệ
          </button>
        </div>
      </form>
    </FormProvider>
  );
};

export default ContractUsForm;
