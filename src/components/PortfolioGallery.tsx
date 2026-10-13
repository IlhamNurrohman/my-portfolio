'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Typography, Card, Row, Col, Button } from 'antd';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const { Title, Paragraph } = Typography;

const galleryItems = [
  { id: 1, color: '#004d33', image: 'url(/img/collection-system/collection-system-login.png)' },
  { id: 2, color: '#005b66', image: 'url(/img/digital-funding/login.png)' },
  { id: 3, color: '#0c2b5e', image: 'url(/img/sam/login.png)' },
  { id: 4, color: '#5c0011', image: 'url(/img/silos/login.png)' },
  { id: 5, color: '#002c8c', image: 'url(/img/bsmr/login.png)' },
  { id: 6, color: '#00474f', image: 'url(/img/ajj/list.png)' },
];

export default function PortfolioGallery() {
  const { t } = useLanguage();
  const [visibleCount, setVisibleCount] = useState(4);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  return (
    <section id="projects" className="gallery-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
      >
        <Title
          level={2}
          style={{
            textAlign: 'center',
            marginBottom: '1rem',
            fontSize: '2.5rem',
            color: 'var(--text-primary)',
          }}
        >
          {t.gallery.title}
        </Title>
        <Paragraph
          style={{
            textAlign: 'center',
            color: 'var(--text-muted)',
            marginBottom: '4rem',
            fontSize: '1.1rem',
          }}
        >
          {t.gallery.subtitle}
        </Paragraph>
      </motion.div>

      <Row gutter={[32, 32]}>
        {galleryItems.slice(0, visibleCount).map((item, index) => {
          const projectData = t.projects[String(item.id)];
          return (
            <Col xs={24} md={12} key={item.id}>
              <Link href={`/projects/${item.id}`} style={{ textDecoration: 'none' }}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: (index % 4) * 0.1 }}
                  whileHover={{ y: -10 }}
                  style={{ cursor: 'pointer', height: '100%' }}
                >
                  <Card
                    hoverable
                    style={{
                      overflow: 'hidden',
                      borderRadius: '16px',
                      border: '1px solid var(--border-color)',
                      boxShadow: 'var(--card-shadow)',
                      height: '100%',
                      backgroundColor: 'var(--bg-card)',
                      transition: 'background-color 0.3s ease, border-color 0.3s ease',
                    }}
                    cover={
                      <div
                        style={{
                          height: '300px',
                          backgroundColor: item.color,
                          backgroundImage: item.image,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <div style={{ width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.1)' }} />
                      </div>
                    }
                  >
                    <Card.Meta
                      title={
                        <span style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>
                          {projectData?.title || ''}
                        </span>
                      }
                      description={
                        <span style={{ color: 'var(--primary-color)', fontWeight: 600 }}>
                          {projectData?.category || ''}
                        </span>
                      }
                    />
                  </Card>
                </motion.div>
              </Link>
            </Col>
          );
        })}
      </Row>

      {visibleCount < galleryItems.length && (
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
              style={{
                padding: '0 3rem',
                height: '50px',
                borderRadius: '25px',
                fontSize: '1.1rem',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              {t.gallery.loadMore}
            </Button>
          </motion.div>
        </div>
      )}

      {/* Other Notable Contributions Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8 }}
        style={{
          marginTop: '8rem',
          borderTop: '1px solid var(--border-gallery)',
          paddingTop: '4rem',
        }}
      >
        <Title
          level={3}
          style={{
            textAlign: 'center',
            marginBottom: '3rem',
            fontSize: '2rem',
            color: 'var(--text-primary)',
          }}
        >
          {t.gallery.otherTitle}
        </Title>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {t.gallery.otherProjects.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ x: 10 }}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1.5rem 0',
                borderBottom: '1px solid var(--other-item-border)',
                gap: '1rem',
              }}
            >
              <div>
                <div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--other-item-name)' }}>
                  {item.name}
                </div>
                <div
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--primary-color)',
                    fontWeight: 600,
                    marginTop: '4px',
                  }}
                >
                  {item.client}
                </div>
              </div>
              <div style={{ fontSize: '1rem', color: 'var(--other-item-role)', textAlign: 'right' }}>
                {item.role}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
