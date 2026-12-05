import React from 'react';
import { IconDocument, IconClipboardCheck, IconCheckCircle, IconSmile, IconRefresh } from './Icons';

export default function StatistikKinerja() {
  const stats = [
    {
      title: "Total Masuk",
      number: "486",
      unit: "Laporan",
      unitColor: "#64748B",
      desc: "Akumulasi aspirasi & laporan tahun ini",
      iconBg: "#EEF2F6",
      iconColor: "#334155",
      icon: <IconDocument size={18} />
    },
    {
      title: "Sedang Diproses",
      number: "18",
      unit: "Aktif di Lapangan",
      unitColor: "#EA580C",
      desc: "Dalam pengerjaan tim teknis desa",
      iconBg: "#FFEDD5",
      iconColor: "#EA580C",
      icon: <IconClipboardCheck size={18} />
    },
    {
      title: "Selesai Ditangani",
      number: "452",
      unit: "Terselesaikan",
      unitColor: "#0D9488",
      desc: "Dokumentasi hasil telah disetujui",
      iconBg: "#CCFBF1",
      iconColor: "#0D9488",
      icon: <IconCheckCircle size={18} />
    },
    {
      title: "Kepuasan Warga",
      number: "96.4%",
      unit: "Sangat Puas",
      unitColor: "#0284C7",
      desc: "Dari survei ulasan warga pelapor",
      iconBg: "#E0F2FE",
      iconColor: "#0284C7",
      icon: <IconSmile size={18} />
    }
  ];

  const sectors = [
    {
      name: "Infrastruktur Jalan & Saluran Air",
      count: "214 Laporan (44%)",
      percentage: 44,
      barColor: "#1E3A5F"
    },
    {
      name: "Penerangan Jalan Umum (PJU)",
      count: "142 Laporan (29%)",
      percentage: 29,
      barColor: "#0D9488"
    },
    {
      name: "Kebersihan & Pengelolaan Sampah",
      count: "88 Laporan (18%)",
      percentage: 18,
      barColor: "#F59E0B"
    },
    {
      name: "Pelayanan Administrasi & Lainnya",
      count: "42 Laporan (9%)",
      percentage: 9,
      barColor: "#94A3B8"
    }
  ];

  return (
    <section className="stats-section" id="statistik">
      <div className="section-container">
        {/* Section Header */}
        <div className="stats-header-row">
          <div>
            <span className="section-tag">TRANSPARANSI KINERJA PEMDES</span>
            <h2 className="section-heading left">Statistik Kinerja Penanganan Keluhan</h2>
          </div>
          <div className="live-update-badge">
            <IconRefresh size={14} className="spin-on-hover" />
            <span>Diperbarui otomatis per hari ini</span>
          </div>
        </div>

        {/* 4 Stat Cards */}
        <div className="stats-grid-4">
          {stats.map((item, idx) => (
            <div key={idx} className="stat-card">
              <div className="stat-card-top">
                <span className="stat-card-title">{item.title}</span>
                <div 
                  className="stat-icon-wrapper"
                  style={{ backgroundColor: item.iconBg, color: item.iconColor }}
                >
                  {item.icon}
                </div>
              </div>

              <div className="stat-number-row">
                <span className="stat-big-number">{item.number}</span>
                <span className="stat-unit" style={{ color: item.unitColor }}>{item.unit}</span>
              </div>

              <p className="stat-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Sector Distribution Card */}
        <div className="sector-distribution-card">
          <div className="sector-left">
            <span className="sector-tag">DISTRIBUSI BERDASARKAN SEKTOR</span>
            <h3 className="sector-title">Bidang Paling Banyak Dilaporkan</h3>
            <p className="sector-desc">
              Prioritas penanganan utama difokuskan pada sarana umum dan keselamatan warga sepanjang 2025.
            </p>
          </div>

          <div className="sector-right">
            {sectors.map((sec, idx) => (
              <div key={idx} className="progress-item">
                <div className="progress-labels">
                  <span className="progress-title">{sec.name}</span>
                  <span className="progress-count">{sec.count}</span>
                </div>
                <div className="progress-track">
                  <div 
                    className="progress-fill"
                    style={{ 
                      width: `${sec.percentage}%`,
                      backgroundColor: sec.barColor 
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
