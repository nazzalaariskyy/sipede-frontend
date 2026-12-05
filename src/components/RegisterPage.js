import React, { useState } from 'react';
import { IconArrowLeft, IconArrowRight, IconUser, IconMail, IconPhone, IconLock, IconEye, IconEyeOff } from './Icons';
import { RegisterIllustration } from './Illustrations';

export default function RegisterPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword) {
      setMessage({ type: 'error', text: 'Mohon lengkapi semua kolom formulir pendaftaran.' });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage({ type: 'error', text: 'Konfirmasi sandi tidak cocok dengan kata sandi.' });
      return;
    }

    if (!formData.agreeTerms) {
      setMessage({ type: 'error', text: 'Anda wajib menyetujui Syarat & Ketentuan Layanan.' });
      return;
    }

    setLoading(true);
    setMessage(null);

    setTimeout(() => {
      setLoading(false);
      setMessage({
        type: 'success',
        text: `Akun warga atas nama "${formData.fullName}" berhasil didaftarkan! Mengalihkan ke halaman masuk...`
      });
      setTimeout(() => {
        onNavigate('masuk');
      }, 1600);
    }, 1000);
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-split-container">
        {/* Left Side: Brand, Catchphrase & Illustration */}
        <div className="auth-left-pane">
          {/* Top Brand */}
          <div className="auth-brand-header">
            <div className="auth-brand-row">
              <span className="auth-brand-name">SiPede</span>
              <span className="auth-village-badge">GEDANGROWO</span>
            </div>
            <p className="auth-brand-sub">Kec. Prambon, Kab. Sidoarjo</p>
          </div>

          {/* Catchphrase */}
          <div className="auth-catchphrase">
            <h2 className="catchphrase-text">
              Mari Bangun Desa yang<br />
              Lebih Baik.
            </h2>
          </div>

          {/* Illustration Container */}
          <div className="auth-illustration-box">
            <RegisterIllustration />
          </div>
        </div>

        {/* Right Side: Auth Card */}
        <div className="auth-right-pane">
          <div className="auth-white-card">
            {/* Back to Home Link */}
            <button 
              type="button" 
              className="back-home-link"
              onClick={() => onNavigate('beranda')}
            >
              <IconArrowLeft size={16} />
              <span>Kembali ke Beranda Utama</span>
            </button>

            {/* Portal Badge */}
            <div className="auth-role-badge">
              <IconUser size={14} />
              <span>Akun Warga Baru</span>
            </div>

            {/* Form Title & Subtitle */}
            <h1 className="auth-form-title">Buat Akun Baru</h1>
            <p className="auth-form-subtitle">
              Daftar untuk mulai menyampaikan pengaduan dan memantau tindak lanjut desa secara langsung.
            </p>

            {/* Notification alert if any */}
            {message && (
              <div className={`auth-alert ${message.type}`}>
                <span>{message.text}</span>
              </div>
            )}

            {/* Register Form */}
            <form onSubmit={handleSubmit} className="auth-form">
              {/* Field 1: Nama Lengkap */}
              <div className="form-group">
                <label className="form-label" htmlFor="register-fullname">
                  Nama Lengkap <span className="req-star">*</span>
                </label>
                <div className="input-with-icon">
                  <span className="input-prefix-icon">
                    <IconUser size={18} />
                  </span>
                  <input
                    id="register-fullname"
                    type="text"
                    className="form-input"
                    placeholder="Masukkan nama lengkap"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    required
                  />
                </div>
                <span className="form-helper-text">
                  Gunakan nama resmi sesuai data KTP warga Desa Gedangrowo.
                </span>
              </div>

              {/* Grid 2 Columns: Email & WhatsApp */}
              <div className="form-row-2col">
                <div className="form-group">
                  <label className="form-label" htmlFor="register-email">
                    Alamat Email <span className="req-star">*</span>
                  </label>
                  <div className="input-with-icon">
                    <span className="input-prefix-icon">
                      <IconMail size={18} />
                    </span>
                    <input
                      id="register-email"
                      type="email"
                      className="form-input"
                      placeholder="Masukkan alamat email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="register-phone">
                    Nomor WhatsApp / HP <span className="req-star">*</span>
                  </label>
                  <div className="input-with-icon">
                    <span className="input-prefix-icon">
                      <IconPhone size={18} />
                    </span>
                    <input
                      id="register-phone"
                      type="tel"
                      className="form-input"
                      placeholder="Masukkan nomor"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Grid 2 Columns: Password & Confirm Password */}
              <div className="form-row-2col">
                <div className="form-group">
                  <label className="form-label" htmlFor="register-password">
                    Kata Sandi <span className="req-star">*</span>
                  </label>
                  <div className="input-with-icon">
                    <span className="input-prefix-icon">
                      <IconLock size={18} />
                    </span>
                    <input
                      id="register-password"
                      type={showPassword ? 'text' : 'password'}
                      className="form-input"
                      placeholder="Masukkan kata sandi"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                    />
                    <button
                      type="button"
                      className="toggle-eye-btn"
                      onClick={() => setShowPassword(!showPassword)}
                      tabIndex={-1}
                      aria-label="Toggle password"
                    >
                      {showPassword ? <IconEyeOff size={18} /> : <IconEye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="register-conf-password">
                    Konfirmasi Sandi <span className="req-star">*</span>
                  </label>
                  <div className="input-with-icon">
                    <span className="input-prefix-icon">
                      <IconLock size={18} />
                    </span>
                    <input
                      id="register-conf-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      className="form-input"
                      placeholder="Ulangi kata sandi"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      required
                    />
                    <button
                      type="button"
                      className="toggle-eye-btn"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      tabIndex={-1}
                      aria-label="Toggle confirm password"
                    >
                      {showConfirmPassword ? <IconEyeOff size={18} /> : <IconEye size={18} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Checkbox: Terms & Privacy */}
              <div className="checkbox-row terms-row">
                <label className="custom-checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.agreeTerms}
                    onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                    required
                  />
                  <span className="checkbox-custom-box"></span>
                  <span className="checkbox-text">
                    Saya menyetujui{' '}
                    <strong className="term-link">Syarat & Ketentuan Layanan</strong> serta{' '}
                    <strong className="term-link">Kebijakan Privasi</strong> Sistem Pengaduan Desa Gedangrowo.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="btn-auth-submit"
                disabled={loading}
              >
                {loading ? (
                  <span>Mendaftarkan Akun...</span>
                ) : (
                  <>
                    <span>Daftar Akun Warga</span>
                    <IconArrowRight size={16} />
                  </>
                )}
              </button>

              {/* Switch to Login */}
              <div className="auth-switch-text">
                Sudah memiliki akun warga?{' '}
                <button 
                  type="button" 
                  className="switch-link-btn"
                  onClick={() => onNavigate('masuk')}
                >
                  Masuk sekarang
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
