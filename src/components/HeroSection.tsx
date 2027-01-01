'use client';

import { motion } from 'framer-motion';
import { Typography, Button } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import CameraLens from './CameraLens';
import { useLanguage } from '@/context/LanguageContext';

const { Title, Paragraph } = Typography;

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="hero-section home-hero">
      <div className="hero-copy">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <Title level={1} className="hero-name">
            {t.hero.firstName} <br />{' '}
            <span>{t.hero.lastName}</span>
          </Title>
          <Paragraph className="hero-bio">
            {t.hero.bio}
          </Paragraph>
          <Button
            type="primary"
            size="large"
            icon={<ArrowRightOutlined />}
            className="hero-project-button"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {t.hero.viewProjects}
          </Button>
        </motion.div>
      </div>
      <div className="hero-visual">
        <motion.div
          className="hero-lens-entry"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <CameraLens />
        </motion.div>
      </div>
    </section>
  );
}

