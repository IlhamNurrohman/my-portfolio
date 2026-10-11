'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import Link from 'next/link';
import { MenuOutlined, CloseOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { useLanguage } from '@/context/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      y: '-100%',
      transition: {
        duration: 0.5,
        ease: 'easeInOut',
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeInOut',
      }
    }
  };

  const linkVariants: Variants = {
    closed: { opacity: 0, y: 20 },
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.2 + i * 0.1,
        duration: 0.5,
        ease: 'easeOut',
      }
    })
  };

  const navLinks = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.projects, href: '/#projects' },
    { name: t.nav.contact, href: '#contact' },
  ];

  return (
    <>
      {/* Top Navbar */}
      <nav style={{ 
        position: isOpen ? 'fixed' : 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        padding: '2rem 5%', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        zIndex: 1001 
      }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '4px', color: isOpen ? '#fff' : '#111' }}>
            ILHAM NURROHMAN
          </div>
        </Link>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          {/* Language Switcher Pill */}
          <div 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '3px',
              borderRadius: '24px',
              backgroundColor: isOpen ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.06)',
              border: isOpen ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.08)',
              backdropFilter: 'blur(8px)',
              transition: 'background-color 0.3s ease',
            }}
          >
            <button
              type="button"
              onClick={() => setLocale('id')}
              style={{
                border: 'none',
                cursor: 'pointer',
                padding: '6px 12px',
                borderRadius: '18px',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '1px',
                backgroundColor: locale === 'id' ? '#0052cc' : 'transparent',
                color: locale === 'id' ? '#fff' : (isOpen ? '#bbb' : '#555'),
                transition: 'all 0.25s ease',
              }}
              title="Bahasa Indonesia"
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              style={{
                border: 'none',
                cursor: 'pointer',
                padding: '6px 12px',
                borderRadius: '18px',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '1px',
                backgroundColor: locale === 'en' ? '#0052cc' : 'transparent',
                color: locale === 'en' ? '#fff' : (isOpen ? '#bbb' : '#555'),
                transition: 'all 0.25s ease',
              }}
              title="English"
            >
              EN
            </button>
          </div>

          {/* Hamburger / Close Menu Button */}
          <Button 
            type="text" 
            icon={isOpen ? <CloseOutlined style={{ fontSize: '1.2rem', color: '#111' }} /> : <MenuOutlined style={{ fontSize: '1.4rem', color: '#111' }} />} 
            onClick={toggleMenu}
            aria-label="Toggle Navigation Menu"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              width: '46px',
              height: '46px',
              backgroundColor: isOpen ? '#fff' : 'rgba(0,0,0,0.06)',
              borderRadius: '8px',
              border: 'none',
              transition: 'background-color 0.2s ease',
            }}
          />
        </div>
      </nav>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100vh',
              backgroundColor: '#111',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              padding: '8rem 5% 4rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '2rem' }}>
              {navLinks.map((link, i) => (
                <motion.div custom={i} variants={linkVariants} key={link.href + link.name}>
                  <Link href={link.href} onClick={toggleMenu} style={{ textDecoration: 'none' }}>
                    <span style={{ 
                      fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
                      fontWeight: 300, 
                      color: '#fff', 
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      transition: 'color 0.3s'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#0052cc')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#fff')}
                    >
                      {link.name}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div 
              custom={navLinks.length} 
              variants={linkVariants}
              style={{ 
                marginTop: 'auto',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1.5rem',
                borderTop: '1px solid rgba(255,255,255,0.1)',
                paddingTop: '2rem',
              }}
            >
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=ilhamnurrohman74@gmail.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                onClick={toggleMenu} 
                style={{ 
                  textDecoration: 'none', 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '1rem', 
                  color: '#fff', 
                  fontSize: '1.25rem', 
                  fontWeight: 500 
                }}
              >
                {t.nav.startProject} <span style={{ color: '#0052cc' }}>→</span>
              </a>

              {/* Language selection in drawer */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ color: '#777', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  {t.nav.languageLabel}:
                </span>
                <button
                  type="button"
                  onClick={() => setLocale('id')}
                  style={{
                    backgroundColor: locale === 'id' ? '#0052cc' : 'rgba(255,255,255,0.08)',
                    color: '#fff',
                    border: locale === 'id' ? '1px solid #0052cc' : '1px solid rgba(255,255,255,0.15)',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    transition: 'all 0.2s',
                  }}
                >
                  🇮🇩 Indonesia
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  style={{
                    backgroundColor: locale === 'en' ? '#0052cc' : 'rgba(255,255,255,0.08)',
                    color: '#fff',
                    border: locale === 'en' ? '1px solid #0052cc' : '1px solid rgba(255,255,255,0.15)',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    transition: 'all 0.2s',
                  }}
                >
                  🇬🇧 English
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
