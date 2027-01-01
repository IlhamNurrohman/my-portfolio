'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Typography, Row, Col, Button } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const { Title } = Typography;

export default function InteractiveFooter() {
  const { t } = useLanguage();

  return (
    <footer
      id="contact"
      style={{
        backgroundColor: 'var(--bg-footer)',
        color: '#fff',
        padding: '8rem 5% 4rem',
        overflow: 'hidden',
        transition: 'background-color 0.3s ease',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            paddingBottom: '4rem',
            marginBottom: '4rem',
          }}
        >
          <Row justify="space-between" align="middle" gutter={[32, 32]}>
            <Col xs={24} md={14}>
              <Title
                style={{
                  color: '#fff',
                  fontSize: 'clamp(3rem, 6vw, 6rem)',
                  fontWeight: 800,
                  margin: 0,
                  lineHeight: 1,
                }}
              >
                {t.footer.titlePart1}
                <br /> {t.footer.titlePart2}
              </Title>
            </Col>
            <Col xs={24} md={10} style={{ textAlign: 'right' }}>
              <a
                href="mailto:ilhamnurrohman74@gmail.com"
              >
                <Button
                  type="primary"
                  size="large"
                  shape="round"
                  icon={<ArrowRightOutlined />}
                  style={{
                    height: '80px',
                    padding: '0 4rem',
                    fontSize: '1.25rem',
                    backgroundColor: '#fff',
                    color: '#111',
                    border: 'none',
                  }}
                >
                  {t.footer.startProject}
                </Button>
              </a>
            </Col>
          </Row>
        </motion.div>

        <Row justify="space-between">
          <Col xs={24} md={12}>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              <Link
                href="mailto:ilhamnurrohman74@gmail.com"
                style={{ color: '#aaa', textDecoration: 'none' }}
              >
                ilhamnurrohman74@gmail.com
              </Link>
              <Link
                href="https://www.linkedin.com/in/ilham-nurrohman"
                target="_blank"
                style={{ color: '#aaa', textDecoration: 'none' }}
              >
                LinkedIn
              </Link>
              <Link
                href="https://wa.me/6281211654947"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#aaa', textDecoration: 'none' }}
              >
                +62 812 1165 4947
              </Link>
            </div>
          </Col>
          <Col xs={24} md={12} style={{ textAlign: 'right' }}>
            <p style={{ color: '#aaa', margin: 0 }}>
              © {new Date().getFullYear()} Ilham Nurrohman. {t.footer.rights}
            </p>
          </Col>
        </Row>
      </div>
    </footer>
  );
}
