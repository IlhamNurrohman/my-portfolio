'use client';

import { motion } from 'framer-motion';
import { Typography, Button } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import ThreeLogo from './ThreeLogo';
import { useLanguage } from '@/context/LanguageContext';

const { Title, Paragraph } = Typography;

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="hero-section" style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
      <div style={{ flex: '1 1 400px', zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <Title
            level={1}
            style={{
              fontSize: '4rem',
              fontWeight: 600,
              color: 'var(--hero-title-color)',
              marginBottom: '1rem',
              lineHeight: 1.1,
            }}
          >
            {t.hero.firstName} <br />{' '}
            <span style={{ color: 'var(--primary-color)' }}>{t.hero.lastName}</span>
          </Title>
          <Paragraph
            style={{
              fontSize: '1.25rem',
              color: 'var(--hero-subtitle)',
              maxWidth: '500px',
              marginBottom: '2rem',
            }}
          >
            {t.hero.bio}
          </Paragraph>
          <Button
            type="primary"
            size="large"
            icon={<ArrowRightOutlined />}
            style={{ height: '50px', padding: '0 30px', fontSize: '1.1rem', borderRadius: '25px' }}
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {t.hero.viewProjects}
          </Button>
        </motion.div>
      </div>
      <div style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <ThreeLogo />
        </motion.div>
      </div>
    </section>
  );
}

