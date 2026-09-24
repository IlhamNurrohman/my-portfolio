'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import Link from 'next/link';
import { MenuOutlined, CloseOutlined } from '@ant-design/icons';
import { Button } from 'antd';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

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
    { name: 'BERANDA', href: '/' },
    { name: 'PROJEK', href: '/#projects' },
    { name: 'KONTAK', href: '#contact' },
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
          <div style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '4px', color: isOpen ? '#fff' : 'inherit', mixBlendMode: isOpen ? 'normal' : 'difference' }}>
            ILHAM NURROHMAN
          </div>
        </Link>
        <div>
          <Button 
            type="text" 
            icon={isOpen ? <CloseOutlined style={{ fontSize: '1.2rem', color: '#666' }} /> : <MenuOutlined style={{ fontSize: '1.5rem', color: 'inherit' }} />} 
            onClick={toggleMenu}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              width: '50px',
              height: '50px',
              backgroundColor: isOpen ? '#fff' : 'rgba(255,255,255,0.1)',
              borderRadius: '0', // Square like the screenshot
              border: 'none',
              mixBlendMode: isOpen ? 'normal' : 'difference'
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
                <motion.div custom={i} variants={linkVariants} key={link.name}>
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
              style={{ marginTop: 'auto' }}
            >
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=ilhamnurrohman74@gmail.com" target="_blank" rel="noopener noreferrer" onClick={toggleMenu} style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '1rem', color: '#fff', fontSize: '1.25rem', fontWeight: 500 }}>
                Mulai Projek <span style={{ color: '#0052cc' }}>→</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
