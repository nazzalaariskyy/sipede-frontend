import React from 'react';
import { IconClose, IconMapPin, IconClock } from './Icons';

export default function ReportDetailModal({ report, onClose, onTrackReport }) {
  if (!report) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box report-detail-box" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="ticket-id-tag">#{report.id}</span>
            <h3 className="modal-title">{report.title}</h3>
          </div>
          <button 
            type="button" 
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Tutup detail"
          >
            <IconClose size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="report-detail-body">
          <div className="report-detail-photo">
            <img src={report.image} alt={report.title} className="detail-img-full" />
          </div>

          <div className="detail-meta-grid">
            <div className="detail-meta-card">
              <span className="meta-card-label">Kategori</span>
              <span className="meta-card-value">{report.category}</span>
            </div>
            <div className="detail-meta-card">
              <span className="meta-card-label">Status</span>
              <span className={`detail-status-text ${report.statusType}`}>
                {report.status}
              </span>
            </div>
            <div className="detail-meta-card">
              <span className="meta-card-label">Lokasi</span>
              <span className="meta-card-value">
                <IconMapPin size={13} style={{ display: 'inline', marginRight: 4 }} />
                {report.location}
              </span>
            </div>
            <div className="detail-meta-card">
              <span className="meta-card-label">Waktu</span>
              <span className="meta-card-value">
                <IconClock size={13} style={{ display: 'inline', marginRight: 4 }} />
                {report.time}
              </span>
            </div>
          </div>

          <div className="detail-quote-box">
            <p className="detail-quote-text">{report.quote}</p>
          </div>

          <div className="detail-narrative">
            <h5 className="narrative-heading">Deskripsi & Tindak Lanjut:</h5>
            <p className="narrative-text">
              {report.details || 'Laporan telah diverifikasi oleh pemerintah desa setempat dan dalam pengawasan terpadu.'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-actions-row">
          <button 
            type="button" 
            className="btn-modal-cancel"
            onClick={onClose}
          >
            Tutup
          </button>
          <button 
            type="button" 
            className="btn-modal-primary"
            onClick={() => {
              onClose();
              onTrackReport(report.id);
            }}
          >
            Lacak Kronologi Tiket #{report.id}
          </button>
        </div>
      </div>
    </div>
  );
}
