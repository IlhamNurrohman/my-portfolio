'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Typography, Card, Row, Col, Button } from 'antd';
import Link from 'next/link';

const { Title, Paragraph } = Typography;

const projects = [
  { id: 1, title: 'Collection System', category: 'Next.js • PT. Bank Kalteng', color: '#004d33', image: 'url(/img/collection-system/collection-system-login.png)' },
  { id: 2, title: 'Digital Funding', category: 'Laravel • PT. Bank Sulteng', color: '#005b66', image: 'url(/img/digital-funding/login.png)' },
  { id: 3, title: 'System Activity Monitoring', category: 'Fullstack Laravel • PT. BPD NTT', color: '#0c2b5e', image: 'url(/img/sam/login.png)' },
  { id: 4, title: 'Screening Intelligence LOS', category: 'Next.js • PT. Bank Kalteng', color: '#5c0011', image: 'url(/img/silos/login.png)' },
  { id: 5, title: 'Professional Certification', category: 'Fullstack Laravel • PT. BSMR', color: '#002c8c', image: 'url(/img/bsmr/login.png)' },
  { id: 6, title: 'Micro Frontend AJJ', category: 'Next.js • PT. LSPPI', color: '#00474f', image: 'url(/img/ajj/list.png)' },
];

const otherProjects = [
  { name: 'Autoreconcile', client: 'PT. Bank Kalteng', role: 'Module Integration' },
  { name: 'Silos Tapera', client: 'PT. Bank Kalteng', role: 'Module Integration & Bug Fixing' },
  { name: 'Webmin Lelang', client: 'PT. Bank Kalteng', role: 'Module Integration, Feature Updates & Bug Fixing' },
  { name: 'Professional Certification', client: 'PT. LSPKS', role: 'Module Integration & Bug Fixing' },
  { name: 'ATA', client: 'PT. LSPKS', role: 'Bug Fixing & Feature Updates' },
  { name: 'Audit Remote', client: 'PT. BPR Eka Dharma', role: 'Module Integration' },
  { name: 'POS & Kasir', client: 'PT. Artajasa', role: 'Frontend Contributor' },
];

export default function PortfolioGallery() {
  const [visibleCount, setVisibleCount] = useState(4);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 4);
  };

  return (
    <section id="projects" className="gallery-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <Title level={2} style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '2.5rem' }}>
          Karya Projek
        </Title>
        <Paragraph style={{ textAlign: 'center', color: '#888', marginBottom: '4rem', fontSize: '1.1rem' }}>
          Kumpulan projek pengembangan web terbaru yang saya kerjakan.
        </Paragraph>
      </motion.div>

      <Row gutter={[32, 32]}>
        {projects.slice(0, visibleCount).map((project, index) => (
          <Col xs={24} md={12} key={project.id}>
            <Link href={`/projects/${project.id}`} style={{ textDecoration: 'none' }}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: (index % 4) * 0.1 }}
                whileHover={{ y: -10 }}
                style={{ cursor: 'pointer', height: '100%' }}
              >
                <Card
                  hoverable
                  style={{ overflow: 'hidden', borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', height: '100%' }}
                  cover={
                    <div style={{ height: '300px', backgroundColor: project.color, backgroundImage: project.image, backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                       {/* Overlay slightly to make it look premium */}
                       <div style={{ width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.1)' }} />
                    </div>
                  }
                >
                  <Card.Meta 
                    title={<span style={{ fontSize: '1.25rem' }}>{project.title}</span>} 
                    description={<span style={{ color: '#0052cc', fontWeight: 600 }}>{project.category}</span>} 
                  />
                </Card>
              </motion.div>
            </Link>
          </Col>
        ))}
      </Row>

      {visibleCount < projects.length && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Button 
              type="default" 
              size="large" 
              onClick={handleLoadMore}
              style={{ padding: '0 3rem', height: '50px', borderRadius: '25px', fontSize: '1.1rem' }}
            >
              Muat Lebih Banyak
            </Button>
          </motion.div>
        </div>
      )}

      {/* Other Notable Contributions Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8 }}
        style={{ marginTop: '8rem', borderTop: '1px solid #eaeaea', paddingTop: '4rem' }}
      >
        <Title level={3} style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2rem' }}>
          Kontribusi Penting Lainnya
        </Title>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {otherProjects.map((item, index) => (
            <motion.div 
              key={index}
              whileHover={{ x: 10 }}
              style={{ 
                display: 'flex', 
                flexWrap: 'wrap',
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '1.5rem 0',
                borderBottom: '1px solid #f0f0f0',
                gap: '1rem'
              }}
            >
              <div>
                <div style={{ fontSize: '1.25rem', fontWeight: 600, color: '#111' }}>{item.name}</div>
                <div style={{ fontSize: '0.9rem', color: '#0052cc', fontWeight: 600, marginTop: '4px' }}>{item.client}</div>
              </div>
              <div style={{ fontSize: '1rem', color: '#666', textAlign: 'right' }}>{item.role}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
