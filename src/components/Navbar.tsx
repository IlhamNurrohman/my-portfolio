'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MenuOutlined, CloseOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      y: '-100%',
      transition: { duration: 0.5, ease: 'easeInOut' },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeInOut' },
    },
  };

  const linkVariants: Variants = {
    closed: { opacity: 0, y: 20 },
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.2 + i * 0.1, duration: 0.5, ease: 'easeOut' },
    }),
  };

  const navLinks = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.projects, href: '/#projects' },
    { name: t.nav.contact, href: '#contact' },
  ];

  // Colors that adapt based on menu open state and theme
  const logoColor = isOpen ? '#fff' : 'var(--nav-logo)';
  const pillBg = isOpen ? 'rgba(255,255,255,0.12)' : 'var(--nav-pill-bg)';
  const pillBorder = isOpen ? '1px solid rgba(255,255,255,0.2)' : `1px solid var(--nav-pill-border)`;
  const inactiveTextColor = isOpen ? '#bbb' : 'var(--nav-pill-inactive-text)';
  const hamburgerBg = isOpen ? '#fff' : 'var(--nav-hamburger-bg)';
  const hamburgerIconColor = isOpen ? '#111' : 'var(--nav-hamburger-icon)';

  if (pathname.startsWith('/resume')) return null;

  return (
    <>
      {/* Top Navbar */}
      <nav
        className="portfolio-navbar"
        style={{
          position: isOpen ? 'fixed' : 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          padding: '2rem 5%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 1001,
        }}
      >
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div
            style={{
              fontSize: '1.25rem',
              fontWeight: 800,
              letterSpacing: '4px',
              color: logoColor,
              transition: 'color 0.3s ease',
            }}
          >
            ILHAM NURROHMAN
          </div>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {/* Language Switcher Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '3px',
              borderRadius: '24px',
              backgroundColor: pillBg,
              border: pillBorder,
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
                color: locale === 'id' ? '#fff' : inactiveTextColor,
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
                color: locale === 'en' ? '#fff' : inactiveTextColor,
                transition: 'all 0.25s ease',
              }}
              title="English"
            >
              EN
            </button>
          </div>

          {/* Dark / Light Mode Toggle */}
          <motion.button
            type="button"
            onClick={toggleTheme}
            whileTap={{ scale: 0.9 }}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: `1px solid ${isOpen ? 'rgba(255,255,255,0.2)' : 'var(--nav-pill-border)'}`,
              backgroundColor: isOpen ? 'rgba(255,255,255,0.12)' : 'var(--theme-toggle-bg)',
              cursor: 'pointer',
              fontSize: '1.1rem',
              transition: 'background-color 0.3s ease, border-color 0.3s ease',
              flexShrink: 0,
            }}
            id="theme-toggle-btn"
          >
            <motion.span
              key={isDark ? 'moon' : 'sun'}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {isDark ? '☀️' : '🌙'}
            </motion.span>
          </motion.button>

          {/* Hamburger / Close Menu Button */}
          <Button
            type="text"
            icon={
              isOpen ? (
                <CloseOutlined style={{ fontSize: '1.2rem', color: hamburgerIconColor }} />
              ) : (
                <MenuOutlined style={{ fontSize: '1.4rem', color: hamburgerIconColor }} />
              )
            }
            onClick={toggleMenu}
            aria-label="Toggle Navigation Menu"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '46px',
              height: '46px',
              backgroundColor: hamburgerBg,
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
                    <span
                      style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        fontWeight: 300,
                        color: '#fff',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        transition: 'color 0.3s',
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
                href="mailto:ilhamnurrohman74@gmail.com"
                onClick={toggleMenu}
                style={{
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '1rem',
                  color: '#fff',
                  fontSize: '1.25rem',
                  fontWeight: 500,
                }}
              >
                {t.nav.startProject} <span style={{ color: '#0052cc' }}>→</span>
              </a>

              {/* Language + Theme selection in drawer */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span
                  style={{
                    color: '#777',
                    fontSize: '0.85rem',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}
                >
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

                {/* Theme toggle in drawer */}
                <button
                  type="button"
                  onClick={toggleTheme}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.15)',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {isDark ? '☀️ Light' : '🌙 Dark'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
