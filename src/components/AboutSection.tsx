'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Typography, Row, Col, Button, Timeline } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

export default function AboutSection() {
  const skills = ['Node.js', 'Next.js', 'React.js', 'JS (ES6+)', 'TypeScript', 'Laravel', 'HTML5', 'CSS3', 'SCSS', 'Ant Design', 'Tailwind', 'Express.js', 'Docker', 'Git', 'Nginx', 'REST API & Microservices', 'MySQL', 'PostgreSQL'];

  return (
    <section style={{ padding: '8rem 5%', backgroundColor: '#000', color: '#fff', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <Row gutter={[48, 48]} align="middle">
          <Col xs={24} md={12}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Title style={{ color: '#fff', fontSize: 'clamp(2.5rem, 4vw, 4rem)', fontWeight: 800 }}>
                MEMBANGUN SOLUSI <br /> WEB BERSKALA BESAR.
              </Title>
              <Paragraph style={{ color: '#aaa', fontSize: '1.25rem', lineHeight: 1.8, maxWidth: '500px', marginTop: '2rem', marginBottom: '2rem' }}>
                Saya terbiasa mengelola sistem berkinerja tinggi, mengoptimalkan infrastruktur server untuk meminimalisasi waktu henti (downtime), serta mengembangkan fitur digital yang sangat responsif.
              </Paragraph>
              <a href="https://drive.google.com/file/d/1IwSy69DDM4jGTfeK_coNsIubByPAnRBD/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                <Button type="primary" size="large" icon={<DownloadOutlined />} style={{ borderRadius: '25px', padding: '0 30px', height: '50px', fontSize: '1.1rem' }}>
                  Unduh CV Saya
                </Button>
              </a>
            </motion.div>
          </Col>
          <Col xs={24} md={12}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                {skills.map((skill, i) => (
                  <motion.div 
                    key={skill}
                    whileHover={{ scale: 1.05, backgroundColor: '#fff', color: '#000' }}
                    style={{ 
                      padding: '1rem 2rem', 
                      border: '1px solid rgba(255,255,255,0.2)', 
                      borderRadius: '30px',
                      fontSize: '1.1rem',
                      fontWeight: 500,
                      cursor: 'default',
                      transition: 'background-color 0.3s ease'
                    }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </Col>
        </Row>
      </div>

      {/* Experience Timeline */}
      <div style={{ maxWidth: '1200px', margin: '8rem auto 0' }}>
        <Title level={2} style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '4rem', textAlign: 'center' }}>
          Jejak Karir
        </Title>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 2rem' }}>
          <Timeline
            mode="alternate"
            items={[
              {
                color: '#0052cc',
                children: (
                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <h3 style={{ color: '#fff', fontSize: '1.25rem', margin: '0 0 8px 0' }}>Fullstack Website <span style={{ color: '#888', fontWeight: 400 }}>| PT. Bayu Sinergi Solusi</span></h3>
                    <p style={{ color: '#0052cc', fontWeight: 600, margin: '0 0 8px 0' }}>2022 - Sekarang</p>
                    <ul style={{ color: '#aaa', fontSize: '1rem', lineHeight: 1.6, paddingLeft: '1.2rem', margin: 0, textAlign: 'left' }}>
                      <li>Penanggung jawab pengembangan dan pemeliharaan 8+ aplikasi web skala enterprise.</li>
                      <li>Mengimplementasikan containerization (Docker), memotong downtime hingga 40%.</li>
                      <li>Merancang integrasi RESTful API untuk pertukaran data antar-sistem real-time.</li>
                      <li>Bertindak sebagai PIC untuk manajemen server (NGINX/Linux) dan incident response.</li>
                    </ul>
                  </motion.div>
                ),
              },
              {
                color: '#fff',
                children: (
                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <h3 style={{ color: '#fff', fontSize: '1.25rem', margin: '0 0 8px 0' }}>Operator Produksi <span style={{ color: '#888', fontWeight: 400 }}>| PT. Ateja Tritunggal</span></h3>
                    <p style={{ color: '#fff', fontWeight: 600, margin: '0 0 8px 0' }}>2021 - 2022</p>
                    <ul style={{ color: '#aaa', fontSize: '1rem', lineHeight: 1.6, paddingLeft: '1.2rem', margin: 0, textAlign: 'left' }}>
                      <li>Mengoperasikan mesin braiding sesuai SOP dan standar produksi.</li>
                      <li>Memantau proses produksi dan memastikan kualitas hasil sesuai spesifikasi.</li>
                      <li>Menangani kendala operasional ringan dan menerapkan prosedur K3.</li>
                    </ul>
                  </motion.div>
                ),
              },
              {
                color: '#aaa',
                children: (
                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <h3 style={{ color: '#fff', fontSize: '1.25rem', margin: '0 0 8px 0' }}>Fullstack Website <span style={{ color: '#888', fontWeight: 400 }}>| Freelance</span></h3>
                    <p style={{ color: '#aaa', fontWeight: 600, margin: '0 0 8px 0' }}>2020</p>
                    <ul style={{ color: '#aaa', fontSize: '1rem', lineHeight: 1.6, paddingLeft: '1.2rem', margin: 0, textAlign: 'left' }}>
                      <li>Merancang dan merilis landing page serta situs web interaktif untuk berbagai klien.</li>
                      <li>Fokus pada optimasi performa page-load dan responsivitas UI/UX.</li>
                      <li>Mengelola konfigurasi hosting dan pemeliharaan server secara mandiri.</li>
                    </ul>
                  </motion.div>
                ),
              },
              {
                color: '#666',
                children: (
                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <h3 style={{ color: '#fff', fontSize: '1.25rem', margin: '0 0 8px 0' }}>Fullstack Website <span style={{ color: '#888', fontWeight: 400 }}>| PT. Dgroup Bisnis Solusindo</span></h3>
                    <p style={{ color: '#666', fontWeight: 600, margin: '0 0 8px 0' }}>2019 - 2020</p>
                    <ul style={{ color: '#aaa', fontSize: '1rem', lineHeight: 1.6, paddingLeft: '1.2rem', margin: 0, textAlign: 'left' }}>
                      <li>Mengembangkan aplikasi ERP kustom untuk industri manufaktur.</li>
                      <li>Membangun arsitektur database (MySQL/PostgreSQL) dan API pendukung.</li>
                    </ul>
                  </motion.div>
                ),
              }
            ]}
          />
        </div>
      </div>
      <div style={{ marginTop: '8rem', overflow: 'hidden', whiteSpace: 'nowrap', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '2rem 0' }}>
        <motion.div
          animate={{ x: [0, -1035] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
          style={{ display: 'inline-block', fontSize: '4rem', fontWeight: 800, color: 'rgba(255,255,255,0.05)', letterSpacing: '4px' }}
        >
          INOVASI MELALUI DESAIN • PENGEMBANGAN FULLSTACK • STRATEGI UI/UX • INOVASI MELALUI DESAIN • PENGEMBANGAN FULLSTACK • STRATEGI UI/UX • 
        </motion.div>
      </div>
    </section>
  );
}
