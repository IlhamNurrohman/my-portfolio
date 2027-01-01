'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { withBasePath } from '@/lib/site-paths';
import './PortfolioGallery.css';

export default function PortfolioGallery() {
  const { t } = useLanguage();
  const [visibleCount, setVisibleCount] = useState(4);
  const galleryItems = Object.entries(t.projects);

  const handleLoadMore = () => {
    setVisibleCount((previous) => Math.min(previous + 4, galleryItems.length));
  };

  const handleCardPointerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty('--tilt-x', `${(-y * 3.2).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(x * 4.2).toFixed(2)}deg`);
  };

  const handleCardPointerLeave = (event: React.PointerEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <section id="projects" className="work-section">
      <motion.header
        className="work-header"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
      >
        <div className="work-heading-copy">
          <div className="work-eyebrow"><span />{t.gallery.sectionLabel}</div>
          <h2 className="work-title">{t.gallery.title}<span>.</span></h2>
          <p className="work-subtitle">{t.gallery.subtitle}</p>
        </div>
        <div className="work-count" aria-label={`${galleryItems.length} ${t.gallery.projectCountLabel}`}>
          <span>{String(galleryItems.length).padStart(2, '0')}</span>
          <span>{t.gallery.projectCountLabel}</span>
        </div>
      </motion.header>

      <div className="work-grid">
        {galleryItems.slice(0, visibleCount).map(([id, project], index) => {
          const isWide = index % 4 === 0 || index % 4 === 3;

          return (
            <Link
              className={`work-card${isWide ? ' work-card-wide' : ''}`}
              href={`/projects/${id}`}
              key={id}
              aria-label={`${t.gallery.viewProject}: ${project.title}`}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
            >
              <div
                className="work-card-image"
                aria-hidden="true"
                style={{ backgroundColor: project.heroColor, backgroundImage: `url(${withBasePath(project.coverImage)})` }}
              />
              <div className="work-card-shade" aria-hidden="true" />
              <motion.div
                className="work-card-content"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: (index % 2) * 0.08 }}
              >
                <div className="work-card-topline">
                  <span>{String(index + 1).padStart(2, '0')} / {t.gallery.projectLabel}</span>
                  <span className="work-card-arrow" aria-hidden="true">↗</span>
                </div>
                <div className="work-card-caption">
                  <p className="work-card-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <span className="work-card-cta">{t.gallery.viewProject}<span aria-hidden="true">↗</span></span>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </div>

      {visibleCount < galleryItems.length && (
        <motion.button
          className="work-load-more"
          type="button"
          onClick={handleLoadMore}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
        >
          <span>{t.gallery.loadMore}</span>
          <span className="load-more-arrow" aria-hidden="true">↓</span>
        </motion.button>
      )}

      <motion.section
        className="contributions-section"
        aria-labelledby="contributions-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
      >
        <div className="contributions-heading">
          <div>
            <div className="work-eyebrow"><span />{t.gallery.contributionLabel}</div>
            <h2 id="contributions-title">{t.gallery.otherTitle}<span>.</span></h2>
          </div>
          <span className="contributions-count">
            {String(t.gallery.otherProjects.length).padStart(2, '0')} {t.gallery.contributionCountLabel}
          </span>
        </div>

        <div className="contributions-grid">
          {t.gallery.otherProjects.map((item, index) => (
            <motion.article
              className="contribution-item"
              key={`${item.name}-${item.client}`}
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <span className="contribution-number">{String(index + 1).padStart(2, '0')}</span>
              <div className="contribution-main">
                <h3>{item.name}</h3>
                <span>{item.client}</span>
              </div>
              <p>{item.role}</p>
              <span className="contribution-mark" aria-hidden="true">↗</span>
            </motion.article>
          ))}
        </div>
      </motion.section>
    </section>
  );
}
