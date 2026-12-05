import React, { useState } from 'react';
import { IconClose, IconCheck } from './Icons';

export default function BuatPengaduanModal({ isOpen, onClose, onComplaintCreated }) {
  const [formData, setFormData] = useState({
    category: 'Infrastruktur Jalan & Saluran Air',
    dusun: 'Dusun Gedangrowo',
    rtRw: 'RT 04 / RW 02',
    title: '',
    description: '',
    isAnonymous: false,
    photoPreview: null
  });

  const [submittedTicket, setSubmittedTicket] = useState(null);

  if (!isOpen) return null;

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, photoPreview: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      alert("Harap lengkapi judul dan deskripsi keluhan Anda.");
      return;
    }

    const randomNum = Math.floor(100 + Math.random() * 900);
    const newTicket = `GDR-2026-${randomNum}`;
    setSubmittedTicket(newTicket);

    if (onComplaintCreated) {
      onComplaintCreated({
        id: newTicket,
        title: formData.title,
        category: formData.category,
        location: `${formData.dusun} ${formData.rtRw}`,
        desc: formData.description,
        isAnonymous: formData.isAnonymous,
        photo: formData.photoPreview || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80'
      });
    }
  };

  const handleResetAndClose = () => {
    setSubmittedTicket(null);
    setFormData({
      category: 'Infrastruktur Jalan & Saluran Air',
      dusun: 'Dusun Gedangrowo',
      rtRw: 'RT 04 / RW 02',
      title: '',
      description: '',
      isAnonymous: false,
      photoPreview: null
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleResetAndClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-group">
            <h3 className="modal-title">Formulir Pengaduan Warga Desa</h3>
            <p className="modal-subtitle">Desa Gedangrowo, Kec. Prambon, Kab. Sidoarjo</p>
          </div>
          <button 
            type="button" 
            className="modal-close-btn"
            onClick={handleResetAndClose}
            aria-label="Tutup formulir"
          >
            <IconClose size={20} />
          </button>
        </div>

        {/* Modal Body */}
        {submittedTicket ? (
          <div className="modal-success-state">
            <div className="success-icon-badge">
              <IconCheck size={32} />
            </div>
            <h4 className="success-heading">Pengaduan Berhasil Terkirim!</h4>
            <p className="success-desc">
              Laporan Anda telah berhasil diregistrasi ke sistem pelayanan SiPede dan akan segera diverifikasi oleh tim teknis desa.
            </p>
            <div className="ticket-display-box">
              <span className="ticket-label">Nomor Tiket Anda:</span>
              <span className="ticket-code">#{submittedTicket}</span>
            </div>
            <p className="ticket-instruction">
              Simpan nomor tiket ini untuk melacak perkembangan penanganan aspirasi Anda secara berkala.
            </p>
            <button 
              type="button" 
              className="btn-modal-primary"
              onClick={handleResetAndClose}
            >
              Selesai & Kembali ke Portal
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="modal-form">
            {/* Category Select */}
            <div className="form-group">
              <label className="form-label">
                Kategori Laporan <span className="req-star">*</span>
              </label>
              <select
                className="form-select"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="Infrastruktur Jalan & Saluran Air">Infrastruktur Jalan & Saluran Air</option>
                <option value="Penerangan Jalan Umum (PJU)">Penerangan Jalan Umum (PJU)</option>
                <option value="Kebersihan & Pengelolaan Sampah">Kebersihan & Pengelolaan Sampah</option>
                <option value="Pelayanan Administrasi & Kependudukan">Pelayanan Administrasi & Kependudukan</option>
                <option value="Keamanan & Ketertiban Desa">Keamanan & Ketertiban Desa</option>
                <option value="Bantuan Sosial & Kesejahteraan">Bantuan Sosial & Kesejahteraan</option>
              </select>
            </div>

            {/* Lokasi: Dusun & RT/RW */}
            <div className="form-row-2col">
              <div className="form-group">
                <label className="form-label">Dusun <span className="req-star">*</span></label>
                <select
                  className="form-select"
                  value={formData.dusun}
                  onChange={(e) => setFormData({ ...formData, dusun: e.target.value })}
                >
                  <option value="Dusun Gedangrowo">Dusun Gedangrowo</option>
                  <option value="Dusun Rowo">Dusun Rowo</option>
                  <option value="Dusun Klagen">Dusun Klagen</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">RT / RW <span className="req-star">*</span></label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Contoh: RT 03 / RW 01"
                  value={formData.rtRw}
                  onChange={(e) => setFormData({ ...formData, rtRw: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Judul Pengaduan */}
            <div className="form-group">
              <label className="form-label">
                Judul Pengaduan <span className="req-star">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Contoh: Lampu PJU Mati di Depan Masjid"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            {/* Deskripsi */}
            <div className="form-group">
              <label className="form-label">
                Uraian Lengkap Kejadian <span className="req-star">*</span>
              </label>
              <textarea
                className="form-textarea"
                rows="3"
                placeholder="Jelaskan secara rinci kendala yang terjadi, patokan lokasi spesifik, dan dampak terhadap warga..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              ></textarea>
            </div>

            {/* Foto Dokumentasi */}
            <div className="form-group">
              <label className="form-label">Foto Bukti / Dokumentasi (Opsional)</label>
              <input 
                type="file" 
                accept="image/*" 
                onChange={handlePhotoUpload}
                className="form-file-input"
              />
              {formData.photoPreview && (
                <div className="preview-container">
                  <img src={formData.photoPreview} alt="Preview Bukti" className="photo-preview" />
                </div>
              )}
            </div>

            {/* Opsi Privasi / Anonim */}
            <div className="checkbox-row anonymous-box">
              <label className="custom-checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.isAnonymous}
                  onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
                />
                <span className="checkbox-custom-box"></span>
                <span className="checkbox-text">
                  <strong>Laporkan sebagai Warga Anonim</strong>
                  <br />
                  <span className="sub-hint">Nama dan identitas Anda disamarkan dari feed publik.</span>
                </span>
              </label>
            </div>

            {/* Modal Actions */}
            <div className="modal-actions-row">
              <button 
                type="button" 
                className="btn-modal-cancel"
                onClick={handleResetAndClose}
              >
                Batal
              </button>
              <button 
                type="submit" 
                className="btn-modal-primary"
              >
                Kirim Pengaduan Sekarang
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
