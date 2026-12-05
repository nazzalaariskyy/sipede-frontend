import React, { useState, useEffect } from 'react';
import './App.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AlurPengaduan from './components/AlurPengaduan';
import StatistikKinerja from './components/StatistikKinerja';
import FeedPengaduan from './components/FeedPengaduan';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';

import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import BuatPengaduanPage from './components/BuatPengaduanPage';

import BuatPengaduanModal from './components/BuatPengaduanModal';
import LacakStatusModal from './components/LacakStatusModal';
import ReportDetailModal from './components/ReportDetailModal';

function App() {
  // Navigation: 'beranda' | 'buat-pengaduan' | 'masuk' | 'daftar'
  const [currentPage, setCurrentPage] = useState('beranda');

  // Modals state
  const [buatModalOpen, setBuatModalOpen] = useState(false);
  const [lacakModalOpen, setLacakModalOpen] = useState(false);
  const [trackTicketId, setTrackTicketId] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleOpenLacak = (ticketId = null) => {
    setTrackTicketId(ticketId);
    setLacakModalOpen(true);
  };

  return (
    <div className="sipede-app">
      {/* 1. Halaman Masuk (Image 1) */}
      {currentPage === 'masuk' && (
        <LoginPage onNavigate={setCurrentPage} />
      )}

      {/* 2. Halaman Daftar (Image 2) */}
      {currentPage === 'daftar' && (
        <RegisterPage onNavigate={setCurrentPage} />
      )}

      {/* 3. Dedicated Halaman Buat Pengaduan (New Request) */}
      {currentPage === 'buat-pengaduan' && (
        <div className="page-with-nav-footer">
          <Navbar 
            onNavigate={setCurrentPage}
            currentPage={currentPage}
            onOpenBuatModal={() => setCurrentPage('buat-pengaduan')}
            onOpenLacakModal={() => handleOpenLacak(null)}
          />

          <main className="main-content">
            <BuatPengaduanPage 
              onNavigate={setCurrentPage}
              onComplaintSubmitted={(newReport) => {
                // User can track their newly created report
              }}
            />
          </main>

          <Footer 
            onNavigate={setCurrentPage}
            onOpenLacakModal={() => handleOpenLacak(null)}
            onOpenBuatModal={() => setCurrentPage('buat-pengaduan')}
          />
        </div>
      )}

      {/* 4. Tampilan Beranda (Image 3, 4, 5) */}
      {currentPage === 'beranda' && (
        <div className="beranda-layout">
          {/* Navigation Bar */}
          <Navbar 
            onNavigate={setCurrentPage}
            currentPage={currentPage}
            onOpenBuatModal={() => setCurrentPage('buat-pengaduan')}
            onOpenLacakModal={() => handleOpenLacak(null)}
          />

          <main className="main-content">
            {/* Image 3: Hero Section */}
            <Hero 
              onOpenBuatModal={() => setCurrentPage('buat-pengaduan')}
              onOpenLacakModal={() => handleOpenLacak(null)}
            />

            {/* Image 3: Alur Pengaduan Mudah dalam 3 Langkah */}
            <AlurPengaduan />

            {/* Image 4: Statistik Kinerja Penanganan Keluhan & Bidang Paling Banyak */}
            <StatistikKinerja />

            {/* Image 4: Update Pengaduan Publik Terbaru */}
            <FeedPengaduan 
              onSelectReport={(report) => setSelectedReport(report)}
            />

            {/* Image 5: CTA Banner */}
            <CtaBanner 
              onOpenBuatModal={() => setCurrentPage('buat-pengaduan')}
            />
          </main>

          {/* Image 5: Footer */}
          <Footer 
            onNavigate={setCurrentPage}
            onOpenLacakModal={() => handleOpenLacak(null)}
            onOpenBuatModal={() => setCurrentPage('buat-pengaduan')}
          />
        </div>
      )}

      {/* Interactive Modals */}
      <BuatPengaduanModal 
        isOpen={buatModalOpen} 
        onClose={() => setBuatModalOpen(false)} 
        onComplaintCreated={() => {
          // Success callback
        }}
      />

      <LacakStatusModal 
        isOpen={lacakModalOpen} 
        onClose={() => {
          setLacakModalOpen(false);
          setTrackTicketId(null);
        }} 
        initialTicket={trackTicketId}
      />

      <ReportDetailModal 
        report={selectedReport} 
        onClose={() => setSelectedReport(null)}
        onTrackReport={(id) => handleOpenLacak(id)}
      />
    </div>
  );
}

export default App;
