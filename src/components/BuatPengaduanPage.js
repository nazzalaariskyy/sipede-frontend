import React, { useState, useRef } from 'react';
import { 
  IconCheck, 
  IconUser, 
  IconEyeOff, 
  IconCamera, 
  IconTrash, 
  IconSend, 
  IconLightbulb, 
  IconShieldCheck, 
  IconLock, 
  IconMapPin, 
  IconMessageSquare, 
  IconScale, 
  IconPhone, 
  IconAlertBeacon 
} from './Icons';

export default function BuatPengaduanPage({ onNavigate, onComplaintSubmitted }) {
  // Form states matching the exact fields in screenshot
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [fullName, setFullName] = useState('');
  const [category, setCategory] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dusun, setDusun] = useState('');
  const [rtRw, setRtRw] = useState('');
  const [patokan, setPatokan] = useState('');
  
  // Sample preloaded photo matching the screenshot ("foto-jalan-berlubang.jpg")
  const [uploadedPhoto, setUploadedPhoto] = useState({
    name: 'foto-jalan-berlubang.jpg',
    size: '1.8 MB',
    url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80'
  });

  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successTicket, setSuccessTicket] = useState(null);

  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Ukuran file melebihi 5MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const sizeFormatted = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
        setUploadedPhoto({
          name: file.name,
          size: sizeFormatted,
          url: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setUploadedPhoto(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isAnonymous && !fullName.trim()) {
      alert("Harap masukkan Nama Lengkap sesuai KTP, atau aktifkan 'Kirim Sebagai Anonim'.");
      return;
    }

    if (!category) {
      alert("Harap pilih Kategori Pengaduan.");
      return;
    }

    if (!title.trim() || !description.trim()) {
      alert("Harap lengkapi Judul dan Uraian Lengkap Masalah.");
      return;
    }

    if (!dusun || !rtRw.trim()) {
      alert("Harap pilih Dusun dan masukkan RT/RW kejadian.");
      return;
    }

    if (!agreeTerms) {
      alert("Harap centang pernyataan kebenaran laporan sebelum mengirim.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const newTicketNumber = `GDR-2026-0${Math.floor(100 + Math.random() * 900)}`;
      setSuccessTicket(newTicketNumber);

      if (onComplaintSubmitted) {
        onComplaintSubmitted({
          id: newTicketNumber,
          title,
          category,
          location: `${dusun} ${rtRw}`,
          reporter: isAnonymous ? 'Warga Anonim' : fullName,
          quote: `"${title}"`,
          image: uploadedPhoto ? uploadedPhoto.url : 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80',
          time: 'Baru saja'
        });
      }
    }, 1000);
  };

  return (
    <div className="pengaduan-page-wrapper">
      <div className="section-container">
        {/* Top Header */}
        <div className="pengaduan-header">
          <span className="pengaduan-tag">KANAL PELAYANAN PENGADUAN WARGA</span>
          <h1 className="pengaduan-main-title">Formulir Pengaduan & Aspirasi Warga</h1>
        </div>

        {/* Green Info Alert Banner */}
        <div className="pengaduan-alert-banner">
          <div className="alert-banner-icon">
            <IconCheck size={16} />
          </div>
          <div className="alert-banner-content">
            <p className="alert-banner-title">
              Laporan Anda akan langsung diteruskan ke Kepala Desa dan Perangkat Teknis terkait di Kantor Desa Gedangrowo.
            </p>
            <p className="alert-banner-desc">
              Identitas pelapor dilindungi sepenuhnya oleh sistem tata kelola desa dan tidak akan ditampilkan secara publik.
            </p>
          </div>
        </div>

        {/* Success Modal / State */}
        {successTicket && (
          <div className="form-success-overlay">
            <div className="form-success-card">
              <div className="success-badge-circle">
                <IconCheck size={36} />
              </div>
              <h2 className="success-card-title">Pengaduan Berhasil Terkirim!</h2>
              <p className="success-card-desc">
                Laporan Anda telah berhasil dicatat dalam Sistem Layanan SiPede Desa Gedangrowo dan siap diverifikasi oleh perangkat desa.
              </p>

              <div className="success-ticket-box">
                <span className="ticket-box-label">NOMOR TIKET RESMI ANDA:</span>
                <span className="ticket-box-number">#{successTicket}</span>
              </div>

              <p className="success-ticket-hint">
                Gunakan nomor tiket ini pada menu "Cek Pengaduan" untuk memantau proses tindak lanjut teknisi di lapangan.
              </p>

              <div className="success-action-btns">
                <button 
                  type="button" 
                  className="btn-success-home"
                  onClick={() => onNavigate('beranda')}
                >
                  Kembali ke Beranda Utama
                </button>
                <button 
                  type="button" 
                  className="btn-success-reset"
                  onClick={() => {
                    setSuccessTicket(null);
                    setTitle('');
                    setDescription('');
                    setPatokan('');
                  }}
                >
                  Buat Laporan Lainnya
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2-Column Content Grid */}
        <div className="pengaduan-grid-layout">
          {/* Left Column: The Main Form */}
          <div className="pengaduan-form-card">
            <form onSubmit={handleSubmit}>
              
              {/* SECTION 1: Informasi Pelapor */}
              <div className="form-step-section">
                <div className="step-section-header">
                  <span className="step-num-badge">1</span>
                  <h3 className="step-section-title">Informasi Pelapor</h3>
                </div>

                {/* Anonymous Toggle Box */}
                <div className="anon-toggle-card">
                  <div className="anon-card-left">
                    <div className="anon-icon-wrap">
                      <IconEyeOff size={18} />
                    </div>
                    <div>
                      <h4 className="anon-title">Kirim Sebagai Anonim</h4>
                      <p className="anon-desc">Sembunyikan nama Anda dari publikasi rangkuman warga</p>
                    </div>
                  </div>

                  {/* Switch Toggle */}
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                {/* Nama Lengkap Input */}
                <div className="form-field-group">
                  <label className="field-label" htmlFor="nama-pelapor">
                    Nama Lengkap <span className="req-red">*</span>
                  </label>
                  <div className="field-input-icon-wrap">
                    <span className="field-prefix-icon">
                      <IconUser size={18} />
                    </span>
                    <input 
                      id="nama-pelapor"
                      type="text" 
                      className={`field-text-input ${isAnonymous ? 'input-dimmed' : ''}`}
                      placeholder={isAnonymous ? 'Nama Lengkap (Disamarkan sebagai Anonim)' : 'Sesuai KTP (contoh: Sugeng Raharjo)'}
                      value={isAnonymous ? '' : fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      disabled={isAnonymous}
                      required={!isAnonymous}
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 2: Detail Pengaduan */}
              <div className="form-step-section">
                <div className="step-section-header">
                  <span className="step-num-badge">2</span>
                  <h3 className="step-section-title">Detail Pengaduan</h3>
                </div>

                {/* Kategori Pengaduan */}
                <div className="form-field-group">
                  <label className="field-label" htmlFor="kategori-pengaduan">
                    Kategori Pengaduan <span className="req-red">*</span>
                  </label>
                  <select 
                    id="kategori-pengaduan"
                    className="field-select-input"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  >
                    <option value="" disabled>Pilih Kategori Permasalahan</option>
                    <option value="Infrastruktur Jalan & Jembatan">Infrastruktur Jalan & Jembatan</option>
                    <option value="Saluran Air & Drainase">Saluran Air & Drainase</option>
                    <option value="Penerangan Jalan Umum (PJU)">Penerangan Jalan Umum (PJU)</option>
                    <option value="Kebersihan & Pengelolaan Sampah">Kebersihan & Pengelolaan Sampah</option>
                    <option value="Pelayanan Administrasi & Kependudukan">Pelayanan Administrasi & Kependudukan</option>
                    <option value="Keamanan & Ketertiban Lingkungan">Keamanan & Ketertiban Lingkungan</option>
                    <option value="Bantuan Sosial & Kesejahteraan">Bantuan Sosial & Kesejahteraan</option>
                  </select>
                </div>

                {/* Judul Singkat Laporan */}
                <div className="form-field-group">
                  <label className="field-label" htmlFor="judul-laporan">
                    Judul Singkat Laporan <span className="req-red">*</span>
                  </label>
                  <input 
                    id="judul-laporan"
                    type="text" 
                    className="field-text-input"
                    placeholder="Contoh: Pipa Saluran Air Pecah di Depan Musholla RT 03"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                {/* Uraian Lengkap Masalah */}
                <div className="form-field-group">
                  <div className="field-label-row">
                    <label className="field-label" htmlFor="uraian-masalah">
                      Uraian Lengkap Masalah <span className="req-red">*</span>
                    </label>
                    <span className="char-counter">
                      {description.length}/500 Karakter
                    </span>
                  </div>
                  <textarea 
                    id="uraian-masalah"
                    className="field-textarea-input"
                    rows="4"
                    maxLength={500}
                    placeholder="Jelaskan kronologi, dampak terhadap warga, dan kebutuhan perbaikan secara terperinci..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  ></textarea>
                </div>
              </div>

              {/* SECTION 3: Lokasi Kejadian */}
              <div className="form-step-section">
                <div className="step-section-header">
                  <span className="step-num-badge">3</span>
                  <h3 className="step-section-title">Lokasi Kejadian</h3>
                </div>

                {/* Dusun & RT/RW (2 columns) */}
                <div className="grid-2col-fields">
                  <div className="form-field-group">
                    <label className="field-label" htmlFor="pilih-dusun">
                      Dusun <span className="req-red">*</span>
                    </label>
                    <select 
                      id="pilih-dusun"
                      className="field-select-input"
                      value={dusun}
                      onChange={(e) => setDusun(e.target.value)}
                      required
                    >
                      <option value="" disabled>Pilih Dusun</option>
                      <option value="Dusun Gedangrowo">Dusun Gedangrowo</option>
                      <option value="Dusun Rowo">Dusun Rowo</option>
                      <option value="Dusun Klagen">Dusun Klagen</option>
                    </select>
                  </div>

                  <div className="form-field-group">
                    <label className="field-label" htmlFor="input-rt-rw">
                      RT / RW <span className="req-red">*</span>
                    </label>
                    <input 
                      id="input-rt-rw"
                      type="text" 
                      className="field-text-input"
                      placeholder="Contoh: RT 02 / RW 01"
                      value={rtRw}
                      onChange={(e) => setRtRw(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Patokan Lokasi Spesifik */}
                <div className="form-field-group">
                  <label className="field-label" htmlFor="patokan-lokasi">
                    Patokan Lokasi Spesifik
                  </label>
                  <input 
                    id="patokan-lokasi"
                    type="text" 
                    className="field-text-input"
                    placeholder="Contoh: Dekat lapangan voli sebelah timur balai RW 01"
                    value={patokan}
                    onChange={(e) => setPatokan(e.target.value)}
                  />
                </div>
              </div>

              {/* SECTION 4: Bukti Foto Pendukung */}
              <div className="form-step-section">
                <div className="step-section-header justify-between">
                  <div className="flex-row items-center gap-2">
                    <span className="step-num-badge">4</span>
                    <h3 className="step-section-title">Bukti Foto Pendukung</h3>
                  </div>
                  <span className="file-size-badge">Maksimal 5MB (JPG, PNG)</span>
                </div>

                {/* Hidden File Input */}
                <input 
                  type="file" 
                  ref={fileInputRef}
                  accept="image/png, image/jpeg, image/jpg"
                  style={{ display: 'none' }}
                  onChange={handleFileUpload}
                />

                {/* Drag and Drop Zone */}
                <div 
                  className="upload-dropzone"
                  onClick={() => fileInputRef.current && fileInputRef.current.click()}
                  role="button"
                  tabIndex={0}
                >
                  <div className="dropzone-camera-icon">
                    <IconCamera size={26} />
                  </div>
                  <p className="dropzone-main-text">
                    Tarik & lepas foto ke sini atau <span className="dropzone-link">Klik untuk unggah</span>
                  </p>
                  <p className="dropzone-sub-text">
                    Sertakan foto kondisi terkini dengan pencahayaan terang
                  </p>
                </div>

                {/* Uploaded File Item Preview (as shown in reference image) */}
                {uploadedPhoto && (
                  <div className="uploaded-file-row">
                    <div className="uploaded-file-left">
                      <div className="uploaded-file-thumb">
                        <img src={uploadedPhoto.url} alt={uploadedPhoto.name} />
                      </div>
                      <div className="uploaded-file-meta">
                        <span className="uploaded-filename">{uploadedPhoto.name}</span>
                        <span className="uploaded-filesize">{uploadedPhoto.size} • Unggahan Selesai</span>
                      </div>
                    </div>

                    <div className="uploaded-file-right">
                      <span className="uploaded-status-badge">
                        <IconCheck size={12} />
                        <span>Terunggah</span>
                      </span>
                      <button 
                        type="button" 
                        className="btn-delete-upload"
                        onClick={handleRemovePhoto}
                        title="Hapus foto"
                      >
                        <IconTrash size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Declaration Checkbox */}
              <div className="form-declaration-row">
                <label className="declaration-label">
                  <input 
                    type="checkbox" 
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    required
                  />
                  <span className="declaration-custom-box"></span>
                  <span className="declaration-text">
                    Saya menyatakan bahwa laporan ini dibuat dengan sebenar-benarnya dan dapat dipertanggungjawabkan untuk kepentingan umum warga Desa Gedangrowo.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <div className="form-submit-row">
                <button 
                  type="submit" 
                  className="btn-submit-pengaduan"
                  disabled={isSubmitting}
                >
                  <IconSend size={16} />
                  <span>{isSubmitting ? 'Mengirimkan Pengaduan...' : 'Kirim Pengaduan Sekarang'}</span>
                </button>
              </div>

            </form>
          </div>

          {/* Right Column: Sidebar Cards */}
          <div className="pengaduan-sidebar">
            
            {/* Sidebar Card 1: Tips Agar Cepat Diproses */}
            <div className="sidebar-card">
              <div className="sidebar-card-header">
                <div className="sidebar-card-icon-wrap teal">
                  <IconLightbulb size={18} />
                </div>
                <h4 className="sidebar-card-title">Tips Agar Cepat Diproses</h4>
              </div>
              <p className="sidebar-card-intro">
                Pemerintah Desa menindaklanjuti keluhan berdasarkan kejelasan bukti dan akurasi titik lokasi:
              </p>

              <div className="sidebar-tips-list">
                <div className="tip-item">
                  <span className="tip-bullet-icon">
                    <IconMapPin size={15} />
                  </span>
                  <p className="tip-text">
                    Tulis RT/RW dan patokan fisik yang mudah ditemukan petugas lapangan.
                  </p>
                </div>

                <div className="tip-item">
                  <span className="tip-bullet-icon">
                    <IconCamera size={15} />
                  </span>
                  <p className="tip-text">
                    Ambil foto bukti dengan sudut pandang yang memperlihatkan skala kerusakan atau pengambilan gambar yang jelas.
                  </p>
                </div>

                <div className="tip-item">
                  <span className="tip-bullet-icon">
                    <IconMessageSquare size={15} />
                  </span>
                  <p className="tip-text">
                    Gunakan bahasa yang santun, objektif, dan tidak bernada provokatif.
                  </p>
                </div>

                <div className="tip-item">
                  <span className="tip-bullet-icon">
                    <IconScale size={15} />
                  </span>
                  <p className="tip-text">
                    Pilih kategori yang paling sesuai agar langsung diterima kasie terkait.
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar Card 2: Jaminan Keamanan & Privasi */}
            <div className="sidebar-card">
              <div className="sidebar-card-header">
                <div className="sidebar-card-icon-wrap blue">
                  <IconShieldCheck size={18} />
                </div>
                <h4 className="sidebar-card-title">Jaminan Keamanan & Privasi</h4>
              </div>
              <p className="sidebar-card-intro">
                Kerahasiaan Anda adalah komitmen utama kami dalam mewujudkan keterbukaan pelayanan desa yang aman bagi semua warga.
              </p>

              {/* Inner highlight box */}
              <div className="sidebar-inner-box">
                <div className="inner-box-header">
                  <IconLock size={14} className="inner-lock-icon" />
                  <span className="inner-box-title">Enkripsi Database Desa</span>
                </div>
                <p className="inner-box-text">
                  Nomor WhatsApp hanya digunakan bot SMS/WA untuk mengirimkan notifikasi nomor tiket dan perubahan status verifikasi.
                </p>
              </div>
            </div>

            {/* Sidebar Card 3: Situasi Darurat (Emergency Callout) */}
            <div className="emergency-callout-card">
              <div className="emergency-top-row">
                <span className="emergency-tag">SITUASI DARURAT</span>
                <IconAlertBeacon size={18} className="emergency-beacon-icon" />
              </div>

              <h4 className="emergency-title">Perlu Penanganan Cepat?</h4>
              <p className="emergency-desc">
                Untuk kebakaran, bencana angin puting beliung, atau keadaan darurat medis, segera hubungi Satgas Siaga Bencana Desa:
              </p>

              <a 
                href="tel:081234567890" 
                className="emergency-action-btn"
              >
                <IconPhone size={16} />
                <span>Posko Siaga: 0812-3456-7890</span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
