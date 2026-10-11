'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Typography, Row, Col, Button, Timeline } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';
import { useLanguage } from '@/context/LanguageContext';

const { Title, Paragraph } = Typography;

export default function AboutSection() {
  const { t } = useLanguage();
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
                {t.about.headingPart1} <br /> {t.about.headingPart2}
              </Title>
              <Paragraph style={{ color: '#aaa', fontSize: '1.25rem', lineHeight: 1.8, maxWidth: '500px', marginTop: '2rem', marginBottom: '2rem' }}>
                {t.about.description}
              </Paragraph>
              <a href="https://drive.google.com/file/d/1IwSy69DDM4jGTfeK_coNsIubByPAnRBD/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                <Button type="primary" size="large" icon={<DownloadOutlined />} style={{ borderRadius: '25px', padding: '0 30px', height: '50px', fontSize: '1.1rem' }}>
                  {t.about.downloadCv}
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
                {skills.map((skill) => (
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
          {t.about.careerTitle}
        </Title>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 2rem' }}>
          <Timeline
            mode="alternate"
            items={t.about.timeline.map((item) => ({
              color: item.color,
              content: (
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                  <h3 style={{ color: '#fff', fontSize: '1.25rem', margin: '0 0 8px 0' }}>
                    {item.role} <span style={{ color: '#888', fontWeight: 400 }}>| {item.company}</span>
                  </h3>
                  <p style={{ color: item.color === '#fff' ? '#fff' : (item.color === '#0052cc' ? '#0052cc' : '#aaa'), fontWeight: 600, margin: '0 0 8px 0' }}>
                    {item.period}
                  </p>
                  <ul style={{ color: '#aaa', fontSize: '1rem', lineHeight: 1.6, paddingLeft: '1.2rem', margin: 0, textAlign: 'left' }}>
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                </motion.div>
              ),
            }))}
          />
        </div>
      </div>
      <div style={{ marginTop: '8rem', overflow: 'hidden', whiteSpace: 'nowrap', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '2rem 0' }}>
        <motion.div
          animate={{ x: [0, -1035] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
          style={{ display: 'inline-block', fontSize: '4rem', fontWeight: 800, color: 'rgba(255,255,255,0.05)', letterSpacing: '4px' }}
        >
          {t.about.marquee}
        </motion.div>
      </div>
    </section>
  );
}
