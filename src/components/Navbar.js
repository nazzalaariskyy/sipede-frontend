import React, { useState } from 'react';

export default function Navbar({ onNavigate, currentPage, onOpenBuatModal, onOpenLacakModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Brand Logo */}
        <div 
          className="navbar-brand" 
          onClick={() => onNavigate('beranda')}
          role="button"
          tabIndex={0}
        >
          <span className="brand-title">SiPede</span>
        </div>

        {/* Desktop Nav Items */}
        <nav className="navbar-nav">
          <button 
            type="button"
            className={`nav-link ${currentPage === 'beranda' ? 'active' : ''}`}
            onClick={() => onNavigate('beranda')}
          >
            Beranda
          </button>
          <button 
            type="button"
            className={`nav-link ${currentPage === 'buat-pengaduan' ? 'active' : ''}`}
            onClick={() => onNavigate('buat-pengaduan')}
          >
            Buat Pengaduan
          </button>
          <button 
            type="button"
            className="nav-link"
            onClick={onOpenLacakModal}
          >
            Cek Pengaduan
          </button>
          <button 
            type="button"
            className="nav-link"
            onClick={() => {
              if (currentPage !== 'beranda') {
                onNavigate('beranda');
                setTimeout(() => {
                  const el = document.getElementById('dashboard-publik');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              } else {
                const el = document.getElementById('dashboard-publik');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Dashboard Publik
          </button>
        </nav>

        {/* Right CTA Actions */}
        <div className="navbar-actions">
          <button 
            type="button"
            className="btn-link-daftar"
            onClick={() => onNavigate('daftar')}
          >
            Daftar
          </button>
          <button 
            type="button"
            className="btn-masuk-pill"
            onClick={() => onNavigate('masuk')}
          >
            Masuk
          </button>

          {/* Mobile hamburger toggle */}
          <button 
            type="button"
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`hamburger-bar ${mobileMenuOpen ? 'open' : ''}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="mobile-dropdown">
          <button 
            className="mobile-nav-link"
            onClick={() => {
              onNavigate('beranda');
              setMobileMenuOpen(false);
            }}
          >
            Beranda
          </button>
          <button 
            className="mobile-nav-link"
            onClick={() => {
              onNavigate('buat-pengaduan');
              setMobileMenuOpen(false);
            }}
          >
            Buat Pengaduan
          </button>
          <button 
            className="mobile-nav-link"
            onClick={() => {
              onOpenLacakModal();
              setMobileMenuOpen(false);
            }}
          >
            Cek Pengaduan
          </button>
          <button 
            className="mobile-nav-link"
            onClick={() => {
              setMobileMenuOpen(false);
              const el = document.getElementById('dashboard-publik');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Dashboard Publik
          </button>
          <div className="mobile-dropdown-auth">
            <button 
              className="btn-mobile-daftar"
              onClick={() => {
                onNavigate('daftar');
                setMobileMenuOpen(false);
              }}
            >
              Daftar Akun
            </button>
            <button 
              className="btn-mobile-masuk"
              onClick={() => {
                onNavigate('masuk');
                setMobileMenuOpen(false);
              }}
            >
              Masuk
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
