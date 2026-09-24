'use client';

import { motion } from 'framer-motion';
import { Typography, Button } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import ThreeLogo from './ThreeLogo';

const { Title, Paragraph } = Typography;

export default function HeroSection() {
  return (
    <section className="hero-section" style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
      <div style={{ flex: '1 1 400px', zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <Title level={1} style={{ fontSize: '4rem', fontWeight: 600, color: '#1a1a1a', marginBottom: '1rem', lineHeight: 1.1 }}>
            Ilham <br /> <span style={{ color: '#0052cc' }}>Nurrohman.</span>
          </Title>
          <Paragraph style={{ fontSize: '1.25rem', color: '#666', maxWidth: '500px', marginBottom: '2rem' }}>
            Fullstack Web Developer dengan pengalaman 4+ tahun dalam merancang, mengoptimalkan, dan mengelola aplikasi web berskala enterprise.
          </Paragraph>
          <Button 
            type="primary" 
            size="large" 
            icon={<ArrowRightOutlined />} 
            style={{ height: '50px', padding: '0 30px', fontSize: '1.1rem', borderRadius: '25px' }}
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Lihat Projek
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
