'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Typography, Row, Col, Button, Image } from 'antd';
import Link from 'next/link';
import './project.css';
import { useLanguage } from '@/context/LanguageContext';

const { Title, Paragraph } = Typography;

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
  const { t } = useLanguage();
  const project = t.projects[id] || t.projects['1'];
  
  // Calculate next project
  const numericId = parseInt(id) || 1;
  const nextId = String((numericId % 6) + 1);
  const nextProject = t.projects[nextId] || t.projects['1'];

  return (
    <div className="project-page">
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
            {t.projectDetails.heroDescPrefix} {project.title}. {t.projectDetails.heroDescSuffix}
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
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <h5 className="section-subtitle">{t.projectDetails.challengeTag}</h5>
            <h2 className="section-title">{t.projectDetails.challengeTitle}</h2>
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
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
              >
                <Image className="mock-image" src={getImageSrc(project.images[0])} alt={`${project.title} screenshot 1`} />
                <Image className="mock-image mt-24" src={getImageSrc(project.images[1])} alt={`${project.title} screenshot 2`} />
              </motion.div>
            </Col>
            <Col xs={24} md={12}>
              <motion.div 
                className="grid-image-wrapper h-full"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Image className="mock-image tall" src={getImageSrc(project.images[2])} alt={`${project.title} screenshot 3`} />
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
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <h5 className="section-subtitle">{t.projectDetails.solutionTag}</h5>
            <h2 className="section-title">{t.projectDetails.solutionTitle}</h2>
            <Paragraph className="section-paragraph">
              {project.solution}
            </Paragraph>

            {project.features && (
              <div style={{ marginTop: '3rem', textAlign: 'left' }}>
                <h5 className="section-subtitle" style={{ color: project.heroColor, marginBottom: '1.5rem', fontWeight: 600 }}>
                  {t.projectDetails.featuresTag}
                </h5>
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
          <h5 className="section-subtitle">{t.projectDetails.ctaTag}</h5>
          <h2 className="cta-title">{t.projectDetails.ctaTitle}</h2>
          <Paragraph className="cta-text">
            {t.projectDetails.ctaDesc}
          </Paragraph>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=ilhamnurrohman74@gmail.com" target="_blank" rel="noopener noreferrer">
            <Button type="primary" size="large" className="cta-button">
              {t.projectDetails.ctaButton}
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
            <h5 className="next-label">{t.projectDetails.nextProjectTag}</h5>
            <h2 className="next-title">{nextProject.title}</h2>
          </motion.div>
        </Link>
      </section>
    </div>
  );
}
