'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Typography, Row, Col, Button, Image, message } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import Link from 'next/link';
import './project.css';

const { Title, Paragraph } = Typography;

// Mock data (in a real app, this would be fetched based on the ID)
const projectsData: Record<string, any> = {
  '1': { 
    title: 'Collection System', 
    subtitle: 'PT. BANK KALTENG',
    category: 'Next.js', 
    heroColor: '#004d33', // Adjusted to match the dark green from the screenshot
    challenge: 'Bank Kalteng membutuhkan sistem pemantauan kualitas kredit dan portofolio terpadu yang mampu melacak proses penagihan kredit secara akurat dan memprediksi potensi penurunan kolektibilitas.',
    solution: 'Dibangun menggunakan Next.js, aplikasi ini menawarkan dasbor komprehensif untuk memantau aktivitas kredit harian, penugasan penagihan, laporan pencairan, serta memberikan peringatan dini otomatis untuk mendeteksi penurunan kualitas kredit.',
    features: [
      'Dasbor Interaktif untuk Pemantauan Kolektibilitas Seluruh Cabang Bank',
      'Sistem Peringatan Dini (Early Warning System) untuk Penurunan Kolektibilitas (H-10)',
      'Pelacakan Aktivitas Penagihan (Telepon, Kunjungan, Chat) secara Real-time',
      'Laporan Rinci Pencairan Dana dan Aktivitas Akun'
    ],
    images: [
      '/img/collection-system/collection-system-ds1.png', 
      '/img/collection-system/collection-system-ds2.png', 
      '/img/collection-system/login2.png'
    ],
    fullImage: '/img/collection-system/collection-system-col-report.png'
  },
  '2': {
    title: 'Digital Funding',
    subtitle: 'PT. BANK SULTENG',
    category: 'Laravel',
    heroColor: '#005b66',
    challenge: 'PT. Bank Sulteng membutuhkan sistem pendanaan digital dan pemantauan lapangan terpusat untuk mengawasi operasional pemasaran, melacak kinerja portofolio multi-produk (Giro, Tabungan, Deposito), serta menetapkan akuntabilitas ketat bagi Funding Officer (FO) dalam akuisisi klien.',
    solution: 'Merancang platform web berkinerja tinggi yang dilengkapi dengan analitik pendanaan eksekutif, manajemen kuota cabang, dan log pemasaran harian otomatis. Aplikasi ini menggunakan validasi kunjungan lapangan berbasis GPS, manajemen jalur prospek interaktif, serta fitur pelaporan instan dalam format PDF dan Excel untuk keperluan audit.',
    features: [
      'Dasbor Eksekutif untuk memantau Giro, Tabungan, dan Deposito dengan analitik YoY, YTD, MoM, dan DoD',
      'Pemantauan Realisasi Program Perbankan (seperti QRIS, EDC, Laku Pandai, dan Prima Optima)',
      'Jadwal Harian Funding Officer & Manajemen Jalur Prospek dengan status real-time',
      'Validasi Geolokasi GPS & Autentikasi Captcha wajib untuk memastikan keabsahan kunjungan lapangan',
      'Matriks Manajemen Target Terpusat di lebih dari 15 kantor cabang regional dengan alokasi bulanan',
      'Laporan Aktivitas Pemasaran Harian Granular dengan filter ganda dan ekspor instan ke PDF & Excel'
    ],
    images: [
      '/img/digital-funding/dashboard.png',
      '/img/digital-funding/laporan-aktivitas.png',
      '/img/digital-funding/image.png'
    ],
    fullImage: '/img/digital-funding/target.png'
  },
  '3': { 
    title: 'System Activity Monitoring', 
    subtitle: 'PT. BPD NUSA TENGGARA TIMUR',
    category: 'Fullstack Laravel', 
    heroColor: '#0c2b5e',
    challenge: 'PT. Bank Pembangunan Daerah Nusa Tenggara Timur (Bank NTT) membutuhkan alat pemantauan terpusat yang sangat canggih untuk mengawasi, mengaudit, dan menganalisis aktivitas sistem terkait analisis kredit, operasional pendanaan, serta kinerja staf secara real-time.',
    solution: 'Membangun dasbor pemantauan Fullstack Laravel yang kuat untuk memberikan visibilitas real-time terhadap target cabang, pelacakan pencapaian kompetitif (Race Analytics), serta log audit komprehensif. Sistem ini menjamin integritas data dan memberdayakan manajemen eksekutif dalam pengambilan keputusan cepat dan akurat.',
    features: [
      'Dasbor Eksekutif Real-time untuk pemantauan sistem dan analitik kinerja secara menyeluruh',
      'Pelacakan Pencapaian Target Interaktif dan analitik kompetitif "Race" antarcabang regional',
      'Pencatatan Aktivitas Granular dan Pelaporan Otomatis dengan kemampuan ekspor dalam berbagai format',
      'Kontrol Akses Berbasis Peran (RBAC) yang terstruktur dengan protokol autentikasi ketat',
      'Integrasi data yang mulus dengan core banking system untuk produk analisis kredit dan pendanaan'
    ],
    images: [
      '/img/sam/dashboard.png', 
      '/img/sam/target.png', 
      '/img/sam/race.png'
    ],
    fullImage: '/img/sam/laporan.png'
  },
  '4': { 
    title: 'Screening Intelligence LOS', 
    subtitle: 'PT. BANK KALTENG',
    category: 'Next.js', 
    heroColor: '#5c0011',
    challenge: 'PT. Bank Kalteng membutuhkan Sistem Originasi Pinjaman (LOS) yang cerdas dan canggih untuk merampingkan proses penyaringan dan pengajuan kredit, yang dirancang khusus untuk portofolio pinjaman Produktif (Komersial) dan Konsumtif.',
    solution: 'Membangun "SILOS" (Screening Intelligence LOS) menggunakan Next.js. Aplikasi web yang sangat responsif ini dilengkapi dengan penilaian kredit otomatis, simulasi keuangan, dan pembuatan hasil secara dinamis untuk mempercepat alur persetujuan pinjaman secara signifikan tanpa mengorbankan akurasi penilaian risiko.',
    features: [
      'Alur Originasi Pinjaman Dinamis yang mendukung produk kredit Produktif (Komersial) dan Konsumtif',
      'Mesin Penilaian Kredit (Scoring) Cerdas untuk penilaian risiko peminjam yang cepat dan otomatis',
      'Modul Simulasi Keuangan Interaktif untuk memproyeksikan amortisasi pinjaman dan kapasitas pembayaran',
      'Dasbor Eksekutif Komprehensif untuk pelacakan pengajuan dan persetujuan kredit secara real-time',
      'Pembuatan Hasil Penilaian Instan untuk mempercepat proses pengambilan keputusan'
    ],
    images: [
      '/img/silos/dashboard.png', 
      '/img/silos/simulasi.png', 
      '/img/silos/hasil.png'
    ],
    fullImage: '/img/silos/scoring.png'
  },
  '5': { 
    title: 'Professional Certification', 
    subtitle: 'PT. BSMR',
    category: 'Fullstack Laravel', 
    heroColor: '#002c8c',
    challenge: 'PT. Badan Sertifikasi Manajemen Risiko (BSMR) membutuhkan platform digital yang aman untuk memodernisasi dan merampingkan seluruh alur kerja sertifikasi manajemen risiko—mulai dari pendaftaran peserta hingga pelaksanaan ujian online dan penilaian otomatis.',
    solution: 'Mengembangkan platform web Fullstack Laravel komprehensif yang mengelola seluruh siklus hidup sertifikasi. Platform ini menyediakan penjadwalan ujian yang mulus, lingkungan pengujian online yang kuat, dan penilaian otomatis untuk meningkatkan efisiensi operasional sekaligus mempertahankan standar integritas sertifikasi tertinggi.',
    features: [
      'Penjadwalan Ujian (Jadwal) Terintegrasi dan portal manajemen peserta yang komprehensif',
      'Lingkungan Ujian Online yang Aman (Ujian), dirancang khusus untuk standar sertifikasi manajemen risiko',
      'Sistem Penilaian & Grading Otomatis (Asesmen) untuk pembuatan hasil yang cepat dan sangat akurat',
      'Manajemen Siklus Hidup Sertifikasi Digital (Sertifikasi) dan pelacakan dari hulu ke hilir',
      'Kontrol Akses Berbasis Peran (RBAC) yang ketat untuk melindungi data sensitif Administrator, Penguji, dan Peserta'
    ],
    images: [
      '/img/bsmr/asesmen.png', 
      '/img/bsmr/sertifikasi.png', 
      '/img/bsmr/jadwal.png'
    ],
    fullImage: '/img/bsmr/ujian.png'
  },
  '6': { 
    title: 'Micro Frontend AJJ', 
    subtitle: 'PT. LSPPI',
    category: 'Next.js', 
    heroColor: '#00474f',
    challenge: 'PT. Lembaga Sertifikasi Profesi Perbankan Indonesia (LSPPI) membutuhkan sistem asesmen jarak jauh yang sangat skalabel, di mana modul ujian yang berbeda dapat beroperasi secara otonom tanpa mengorbankan keamanan atau integrasi seluruh sistem.',
    solution: 'Merancang arsitektur aplikasi web Micro Frontend mutakhir menggunakan Next.js. Pendekatan terdesentralisasi ini memungkinkan setiap komponen asesmen untuk dikembangkan, di-deploy, dan diskalakan secara independen—memberikan pengalaman digital yang sangat mulus, interaktif, dan toleran terhadap kesalahan bagi penguji dan peserta jarak jauh.',
    features: [
      'Arsitektur Micro Frontend Mutakhir yang memungkinkan penerapan modul independen dan skalabilitas tanpa batas',
      'Mesin Asesmen Jarak Jauh Terintegrasi (Asesmen) yang disesuaikan untuk standar sertifikasi perbankan yang ketat',
      'Alur Verifikasi Dokumen Komprehensif (Dokumen & Persyaratan) untuk penyaringan peserta yang ketat',
      'Penjadwalan Asesmen Interaktif (Jadwal) dan Pelacakan Peserta secara Real-time (List)',
      'Konteks eksekusi terisolasi yang memastikan keamanan data maksimum, keandalan modular, dan isolasi kesalahan'
    ],
    images: [
      '/img/ajj/jadwal.png', 
      '/img/ajj/dokumen.png', 
      '/img/ajj/persyaratan.png'
    ],
    fullImage: '/img/ajj/asesmen.png'
  },
};

const getImageSrc = (img?: string) => {
  if (!img) return '';
  if (img.startsWith('url(')) {
    return img.slice(4, -1).replace(/['"]/g, '');
  }
  return img;
};

const getBgUrl = (img?: string) => {
  if (!img) return '';
  if (img.startsWith('url(')) return img;
  return `url(${img})`;
};

export default function ProjectDetails({ id }: { id: string }) {
  const project = projectsData[id] || projectsData['1'];
  
  // Calculate next project
  const numericId = parseInt(id) || 1;
  const nextId = String((numericId % 6) + 1);
  const nextProject = projectsData[nextId];

  return (
    <div className="project-page">
      {/* Navigation */}
      {/* <nav className="project-nav">
        <Link href="/">
          <Button type="link" icon={<ArrowLeftOutlined />} className="nav-back-btn">
            Back to Home
          </Button>
        </Link>
      </nav> */}

      {/* Hero Section */}
      <section 
        className="project-hero" 
        style={{ backgroundColor: project.heroColor }}
      >
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="eyebrow">
            <div className="line"></div>
            <h4>{project.subtitle}</h4>
          </div>
          <Title className="hero-title">{project.title}</Title>
          <Paragraph className="hero-description">
            Strategi pengembangan dan arsitektur sistem mutakhir untuk {project.title}. 
            Kami membangun infrastruktur digital yang sangat inovatif, aman, dan andal.
          </Paragraph>
        </motion.div>
      </section>

      {/* The Challenge */}
      <section className="content-section">
        <div className="container">
          <motion.div 
            className="text-block"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h5 className="section-subtitle">TANTANGAN</h5>
            <h2 className="section-title">LATAR BELAKANG</h2>
            <Paragraph className="section-paragraph">
              {project.challenge}
            </Paragraph>
          </motion.div>
        </div>
      </section>

      {/* Grid Image Section */}
      <section className="grid-section">
        <div className="container">
          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <motion.div 
                className="grid-image-wrapper"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <Image className="mock-image" src={getImageSrc(project.images[0])} />
                <Image className="mock-image mt-24" src={getImageSrc(project.images[1])} />
              </motion.div>
            </Col>
            <Col xs={24} md={12}>
              <motion.div 
                className="grid-image-wrapper h-full"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Image className="mock-image tall" src={getImageSrc(project.images[2])} />
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* The Solution */}
      <section className="content-section bg-light">
        <div className="container">
          <motion.div 
            className="text-block"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h5 className="section-subtitle">SOLUSI</h5>
            <h2 className="section-title">PENDEKATAN KAMI</h2>
            <Paragraph className="section-paragraph">
              {project.solution}
            </Paragraph>

            {project.features && (
              <div style={{ marginTop: '3rem', textAlign: 'left' }}>
                <h5 className="section-subtitle" style={{ color: project.heroColor, marginBottom: '1.5rem', fontWeight: 600 }}>FITUR UTAMA</h5>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {project.features.map((feature: string, idx: number) => (
                    <li key={idx} style={{ 
                      fontSize: '1.25rem', 
                      color: '#444', 
                      marginBottom: '1rem',
                      display: 'flex',
                      alignItems: 'start',
                      gap: '1rem'
                    }}>
                      <span style={{ color: project.heroColor, fontSize: '1.5rem', lineHeight: '1.25rem' }}>•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Full Width Image */}
      <section className="full-image-section">
        <motion.div 
          className="full-image" 
          style={{ backgroundImage: getBgUrl(project.fullImage), backgroundSize: 'cover', backgroundPosition: 'center' }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        ></motion.div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <motion.div 
          className="cta-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h5 className="section-subtitle">TERTARIK BEKERJA SAMA?</h5>
          <h2 className="cta-title">HUBUNGI SAYA</h2>
          <Paragraph className="cta-text">
            Punya ide projek atau sedang mencari fullstack developer berdedikasi? Jangan ragu untuk menghubungi saya dan mari diskusikan bagaimana kita bisa membangun sesuatu yang luar biasa bersama.
          </Paragraph>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=ilhamnurrohman74@gmail.com" target="_blank" rel="noopener noreferrer">
            <Button type="primary" size="large" className="cta-button">
              HUBUNGI SAYA DI SINI
            </Button>
          </a>
        </motion.div>
      </section>

      {/* Next Project Section */}
      <section className="next-project-section" style={{ backgroundColor: nextProject.heroColor }}>
        <Link href={`/projects/${nextId}`} style={{ display: 'block', textDecoration: 'none', width: '100%' }}>
          <motion.div 
            className="next-project-content"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            whileHover={{ scale: 0.98 }}
            transition={{ duration: 0.5 }}
          >
            <h5 className="next-label">PROJEK SELANJUTNYA</h5>
            <h2 className="next-title">{nextProject.title}</h2>
          </motion.div>
        </Link>
      </section>
    </div>
  );
}
