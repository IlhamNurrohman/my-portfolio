'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Typography, Row, Col, Button, Timeline } from 'antd';
import { FilePdfOutlined } from '@ant-design/icons';
import { useLanguage } from '@/context/LanguageContext';
import { skillGroups } from '@/data/skills';
import { withBasePath } from '@/lib/site-paths';

const { Title, Paragraph } = Typography;

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      style={{
        padding: '8rem 5%',
        backgroundColor: 'var(--bg-about)',
        color: '#fff',
        overflow: 'hidden',
        transition: 'background-color 0.3s ease',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <Row gutter={[48, 48]} align="middle">
          {/* Left: heading + description + CV button */}
          <Col xs={24} md={12}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Title style={{ color: '#fff', fontSize: 'clamp(2.5rem, 4vw, 4rem)', fontWeight: 800 }}>
                {t.about.headingPart1} <br /> {t.about.headingPart2}
              </Title>
              <Paragraph
                style={{
                  color: '#aaa',
                  fontSize: '1.25rem',
                  lineHeight: 1.8,
                  maxWidth: '500px',
                  marginTop: '2rem',
                  marginBottom: '2rem',
                }}
              >
                {t.about.description}
              </Paragraph>
              <a
                href={withBasePath('/resume')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  type="primary"
                  size="large"
                  icon={<FilePdfOutlined />}
                  style={{
                    borderRadius: '25px',
                    padding: '0 30px',
                    height: '50px',
                    fontSize: '1.1rem',
                  }}
                >
                  {t.about.downloadCv}
                </Button>
              </a>
            </motion.div>
          </Col>

          {/* Right: Grouped Skills */}
          <Col xs={24} md={12}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {skillGroups.map((group, groupIdx) => (
                  <motion.div
                    key={group.category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
                    style={{
                      borderRadius: '16px',
                      padding: '1.25rem 1.5rem',
                      border: '1px solid rgba(255,255,255,0.08)',
                      background: 'rgba(255,255,255,0.03)',
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    {/* Category header */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        marginBottom: '0.85rem',
                      }}
                    >
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          backgroundColor: group.accent,
                          flexShrink: 0,
                          display: 'inline-block',
                        }}
                      />
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          letterSpacing: '2px',
                          textTransform: 'uppercase',
                          color: group.accent,
                        }}
                      >
                        {group.icon} {group.category}
                      </span>
                    </div>

                    {/* Skill tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                      {group.skills.map((skill) => (
                        <motion.div
                          key={skill}
                          whileHover={{ scale: 1.06, backgroundColor: group.accent, borderColor: group.accent }}
                          style={{
                            padding: '0.45rem 1rem',
                            border: '1px solid rgba(255,255,255,0.18)',
                            borderRadius: '20px',
                            fontSize: '0.9rem',
                            fontWeight: 500,
                            cursor: 'default',
                            color: '#fff',
                            transition: 'background-color 0.25s ease, border-color 0.25s ease',
                          }}
                        >
                          {skill}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </Col>
        </Row>
      </div>

      {/* Experience Timeline */}
      <div className="career-section">
        <Title
          level={2}
          className="career-heading"
        >
          {t.about.careerTitle}
        </Title>
        <div className="career-timeline-container">
          <Timeline
            mode="alternate"
            className="career-timeline"
            items={t.about.timeline.map((item) => ({
              color: item.color,
              content: (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h3 style={{ color: '#fff', fontSize: '1.25rem', margin: '0 0 8px 0' }}>
                    {item.role}{' '}
                    <span className="career-company">{item.company}</span>
                  </h3>
                  <p
                    style={{
                      color:
                        item.color === '#fff'
                          ? '#fff'
                          : item.color === '#0052cc'
                          ? '#0052cc'
                          : '#aaa',
                      fontWeight: 600,
                      margin: '0 0 8px 0',
                    }}
                  >
                    {item.period}
                  </p>
                  <ul
                    style={{
                      color: '#aaa',
                      fontSize: '1rem',
                      lineHeight: 1.6,
                      paddingLeft: '1.2rem',
                      margin: 0,
                      textAlign: 'left',
                    }}
                  >
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                  {item.company === 'PT. Bayu Sinergi Solusi' && (
                    <div className="career-client-work">
                      <h4>{t.resume.clientWorkLabel}</h4>
                      <ul>
                        {t.resume.clientCollaborationPoints.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              ),
            }))}
          />
        </div>
      </div>

      <div className="education-section">
        <Title level={2} className="education-heading">
          {t.resume.education}
        </Title>
        <div className="education-grid">
          {t.resume.educationItems.map((item, index) => (
            <motion.article
              className="education-card"
              key={item.program}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <span className="education-card-period">{item.period}</span>
              <h3>{item.program}</h3>
              <p>{item.institution}</p>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Marquee */}
      {/* <div
        style={{
          marginTop: '8rem',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          padding: '2rem 0',
        }}
      >
        <motion.div
          animate={{ x: [0, -1035] }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 20 }}
          style={{
            display: 'inline-block',
            fontSize: '4rem',
            fontWeight: 800,
            color: 'rgba(255,255,255,0.05)',
            letterSpacing: '4px',
          }}
        >
          {t.about.marquee}
        </motion.div>
      </div> */}
    </section>
  );
}
