import React from 'react';
import { IconMapPin, IconClock, IconArrowRight, IconCheck, IconDocument } from './Icons';

export default function FeedPengaduan({ onSelectReport }) {
  const reports = [
    {
      id: "GDR-2025-0089",
      status: "Selesai",
      statusType: "success",
      category: "Infrastruktur Jalan",
      title: "Jalan Berlubang Gapura Timur",
      quote: '"Perbaikan jalan berlubang dekat gapura timur telah selesai diaspal."',
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80",
      location: "Dusun Gedangrowo RT 04",
      time: "2 jam yang lalu",
      reporter: "Warga RT 04 (Anonim)",
      date: "24 Nov 2026",
      details: "Laporan jalan berlubang yang membahayakan pengendara motor di depan gapura masuk Dusun Gedangrowo telah ditambal dan diaspal ulang oleh tim pemeliharaan infrastruktur desa."
    },
    {
      id: "GDR-2025-0092",
      status: "Diproses",
      statusType: "process",
      category: "Penerangan Jalan",
      title: "Lampu Bohlam LED Tenaga Surya",
      quote: '"Petugas teknis PLN desa sedang penggantian bohlam LED tenaga surya."',
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
      location: "Dusun Rowo RT 02",
      time: "5 jam yang lalu",
      reporter: "Sdr. Bambang (Terverifikasi)",
      date: "24 Nov 2026",
      details: "Penerangan jalan di tikungan Dusun Rowo mati sejak dua malam lalu. Tim teknis sedang melakukan pergantian baterai panel surya dan lampu LED 50W baru."
    },
    {
      id: "GDR-2025-0095",
      status: "Menunggu",
      statusType: "pending",
      category: "Kebersihan & Sampah",
      title: "Pembersihan Saluran Air Tersumbat",
      quote: '"Laporan penumpukan sampah saluran air telah dijadwalkan kerja bakti Jumat bersih."',
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
      location: "Dusun Klagen RT 01",
      time: "1 hari yang lalu",
      reporter: "Ibu Siti (Terverifikasi)",
      date: "23 Nov 2026",
      details: "Endapan sampah ranting dan plastik menghambat aliran air irigasi sawah. Kepala Dusun Klagen telah mengagendakan gotong royong warga bersama satgas lingkungan desa."
    }
  ];

  const getStatusBadge = (status, type) => {
    if (type === 'success') {
      return (
        <span className="feed-status-badge success">
          <IconCheck size={12} />
          <span>Selesai</span>
        </span>
      );
    }
    if (type === 'process') {
      return (
        <span className="feed-status-badge process">
          <span className="status-dot-process"></span>
          <span>Diproses</span>
        </span>
      );
    }
    return (
      <span className="feed-status-badge pending">
        <span className="status-dot-pending"></span>
        <span>Menunggu</span>
      </span>
    );
  };

  return (
    <section className="feed-section" id="dashboard-publik">
      <div className="section-container">
        {/* Header Row */}
        <div className="feed-header-row">
          <div>
            <span className="section-tag">FEED PUBLIK TERBUKA</span>
            <h2 className="section-heading left">Update Pengaduan Publik Terbaru</h2>
            <p className="feed-subtext">
              Data identitas pelapor dilindungi sesuai standar kerahasiaan desa.
            </p>
          </div>

          <button 
            type="button" 
            className="feed-view-all-btn"
            onClick={() => onSelectReport(reports[0])}
          >
            <span>Lihat Seluruh Laporan di Dashboard Publik</span>
            <IconArrowRight size={16} />
          </button>
        </div>

        {/* 3 Report Cards Grid */}
        <div className="feed-grid-3">
          {reports.map((item) => (
            <div 
              key={item.id} 
              className="report-card"
              onClick={() => onSelectReport(item)}
              role="button"
              tabIndex={0}
            >
              {/* Card Header with Badges */}
              <div className="report-card-top">
                <span className="ticket-badge">#{item.id}</span>
                {getStatusBadge(item.status, item.statusType)}
              </div>

              {/* Category */}
              <div className="report-category">
                <IconDocument size={14} className="cat-icon" />
                <span>{item.category}</span>
              </div>

              {/* Title & Quote */}
              <h3 className="report-title">{item.title}</h3>
              <p className="report-quote">{item.quote}</p>

              {/* Image Preview */}
              <div className="report-image-box">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="report-photo"
                  loading="lazy"
                />
              </div>

              {/* Card Footer: Location & Time */}
              <div className="report-card-bottom">
                <div className="report-location">
                  <IconMapPin size={14} />
                  <span>{item.location}</span>
                </div>
                <div className="report-time">
                  <IconClock size={13} />
                  <span>{item.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
