import React, { useState } from 'react';
import { IconArrowLeft, IconArrowRight, IconMail, IconLock, IconEye, IconEyeOff, IconUser } from './Icons';
import { LoginIllustration } from './Illustrations';

export default function LoginPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
    remember: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.identifier || !formData.password) {
      setMessage({ type: 'error', text: 'Mohon isi Email/Username dan Kata Sandi.' });
      return;
    }

    setLoading(true);
    setMessage(null);

    setTimeout(() => {
      setLoading(false);
      setMessage({
        type: 'success',
        text: `Selamat datang kembali, ${formData.identifier}! Anda berhasil masuk ke portal SiPede Gedangrowo.`
      });
      setTimeout(() => {
        onNavigate('beranda');
      }, 1500);
    }, 900);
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
              Suara Anda,<br />
              Perubahan untuk Desa.
            </h2>
          </div>

          {/* Illustration Container */}
          <div className="auth-illustration-box">
            <LoginIllustration />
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
              <span>Portal Akun Warga</span>
            </div>

            {/* Form Title & Subtitle */}
            <h1 className="auth-form-title">Selamat Datang Kembali!</h1>
            <p className="auth-form-subtitle">
              Masuk untuk mengelola dan memantau status penyelesaian pengaduan Anda secara berkala.
            </p>

            {/* Notification alert if any */}
            {message && (
              <div className={`auth-alert ${message.type}`}>
                <span>{message.text}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="auth-form">
              {/* Field 1: Email or Username */}
              <div className="form-group">
                <label className="form-label" htmlFor="email-username">
                  Email atau Username <span className="req-star">*</span>
                </label>
                <div className="input-with-icon">
                  <span className="input-prefix-icon">
                    <IconMail size={18} />
                  </span>
                  <input
                    id="email-username"
                    type="text"
                    className="form-input"
                    placeholder="Masukkan Email atau Username"
                    value={formData.identifier}
                    onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                    required
                  />
                </div>
                <span className="form-helper-text">
                  Gunakan alamat email atau nomor NIK/ID yang telah diverifikasi.
                </span>
              </div>

              {/* Field 2: Password */}
              <div className="form-group">
                <div className="label-with-action">
                  <label className="form-label" htmlFor="login-password">
                    Kata Sandi (Password) <span className="req-star">*</span>
                  </label>
                  <button 
                    type="button" 
                    className="forgot-pass-btn"
                    onClick={() => alert("Fitur reset kata sandi telah dikirim ke admin desa atau email terdaftar Anda.")}
                  >
                    Lupa password?
                  </button>
                </div>
                <div className="input-with-icon">
                  <span className="input-prefix-icon">
                    <IconLock size={18} />
                  </span>
                  <input
                    id="login-password"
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
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <IconEyeOff size={18} /> : <IconEye size={18} />}
                  </button>
                </div>
              </div>

              {/* Checkbox: Remember device */}
              <div className="checkbox-row">
                <label className="custom-checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.remember}
                    onChange={(e) => setFormData({ ...formData, remember: e.target.checked })}
                  />
                  <span className="checkbox-custom-box"></span>
                  <span className="checkbox-text">Ingat saya di perangkat ini</span>
                </label>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="btn-auth-submit"
                disabled={loading}
              >
                {loading ? (
                  <span>Memproses...</span>
                ) : (
                  <>
                    <span>Masuk ke SiPede</span>
                    <IconArrowRight size={16} />
                  </>
                )}
              </button>

              {/* Switch to Register */}
              <div className="auth-switch-text">
                Belum memiliki akun warga?{' '}
                <button 
                  type="button" 
                  className="switch-link-btn"
                  onClick={() => onNavigate('daftar')}
                >
                  Daftar sekarang
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
