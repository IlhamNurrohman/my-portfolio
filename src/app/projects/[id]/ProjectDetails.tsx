'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Typography, Button, Image } from 'antd';
import Link from 'next/link';
import './project.css';
import { useLanguage } from '@/context/LanguageContext';
import { withBasePath } from '@/lib/site-paths';

const { Title, Paragraph } = Typography;

export default function ProjectDetails({ id }: { id: string }) {
  const { t } = useLanguage();
  const project = t.projects[id] || t.projects['1'];
  const projectIds = Object.keys(t.projects);
  const numericId = Number.parseInt(id, 10) || 1;
  const nextId = String((numericId % projectIds.length) + 1);
  const nextProject = t.projects[nextId] || t.projects[projectIds[0]];

  return (
    <main className="project-page">
      <section className="project-hero" style={{ backgroundColor: project.heroColor }}>
        <div
          className="project-hero-image"
          role="img"
          aria-label={`${project.title} project preview`}
          style={{ backgroundImage: `url(${withBasePath(project.coverImage)})` }}
        />
        <div className="project-hero-shade" />
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
        >
          <div className="eyebrow">
            <span className="eyebrow-line" />
            <span>{project.subtitle}</span>
          </div>
          <Title className="hero-title">{project.title}</Title>
          <Paragraph className="hero-description">
            {t.projectDetails.heroDescPrefix} {project.title}. {t.projectDetails.heroDescSuffix}
          </Paragraph>
          <a className="hero-scroll-cue" href="#project-story">
            <span className="hero-scroll-dot" />
            {t.projectDetails.heroScroll}
          </a>
        </motion.div>
        <span className="hero-index">PROJECT / {String(numericId).padStart(2, '0')}</span>
      </section>

      <section className="project-meta" aria-label="Project information">
        <div className="project-meta-item">
          <span className="meta-label">{t.projectDetails.clientLabel}</span>
          <span className="meta-value">{project.subtitle}</span>
        </div>
        <div className="project-meta-item project-meta-stack">
          <span className="meta-label">{t.projectDetails.techContextLabel}</span>
          <span className="meta-value">{project.category}</span>
        </div>
        <span className="meta-number">
          {String(numericId).padStart(2, '0')} — {String(projectIds.length).padStart(2, '0')}
        </span>
      </section>

      <section className="story-section" id="project-story">
        <div className="story-index"><span>01</span><span>{t.projectDetails.storyLabel}</span></div>
        <motion.div
          className="story-copy"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <h5 className="section-subtitle">{t.projectDetails.challengeTag}</h5>
          <h2 className="section-title">{t.projectDetails.challengeTitle}</h2>
          <Paragraph className="section-paragraph">{project.challenge}</Paragraph>
        </motion.div>
        <figure className="story-image-frame">
          <Image
            className="story-image"
            src={withBasePath(project.images[0])}
            alt={`${project.title} interface preview`}
            preview={{ mask: t.projectDetails.viewImage }}
          />
          <figcaption><span>FIG. 01</span><span>{project.title} / {t.projectDetails.overviewCaption}</span></figcaption>
        </figure>
      </section>

      <section className="editorial-gallery" aria-label={`${project.title} screenshots`}>
        <div className="gallery-heading">
          <div>
            <span className="gallery-kicker">{t.projectDetails.galleryLabel}</span>
            <h2>
              {t.projectDetails.galleryTitle}<span>.</span>
            </h2>
          </div>
          <span className="gallery-count">{String(Math.max(project.images.length - 1, 0)).padStart(2, '0')} {t.projectDetails.framesLabel}</span>
        </div>
        <div className="project-gallery-grid">
          {project.images.slice(1).map((image, index) => (
            <figure className={`project-gallery-card project-gallery-card-${index + 1}`} key={image}>
              <div className="project-gallery-image-wrap">
                <Image
                  className="project-gallery-image"
                  src={withBasePath(image)}
                  alt={`${project.title} screenshot ${index + 2}`}
                  preview={{ mask: t.projectDetails.viewImage }}
                />
              </div>
              <figcaption>
                <span>{`0${index + 2} / ${t.projectDetails.screenLabel}`}</span>
                <span>{project.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="approach-section">
        <div className="approach-index"><span>02</span><span>{t.projectDetails.approachLabel}</span></div>
        <motion.div
          className="approach-content"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <h5 className="section-subtitle">{t.projectDetails.solutionTag}</h5>
          <h2 className="section-title">{t.projectDetails.solutionTitle}</h2>
          <Paragraph className="section-paragraph">{project.solution}</Paragraph>
          {project.features.length > 0 && (
            <div className="features-block">
              <h3 className="features-title">{t.projectDetails.featuresTag}</h3>
              <ol className="features-list">
                {project.features.map((feature, index) => (
                  <li key={`${index}-${feature}`}>
                    <span className="feature-number">{String(index + 1).padStart(2, '0')}</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </motion.div>
      </section>

      <figure className="featured-frame">
        <Image
          className="featured-image"
          src={withBasePath(project.fullImage)}
          alt={`${project.title} featured screen`}
          preview={{ mask: t.projectDetails.viewImage }}
        />
        <figcaption><span>{t.projectDetails.featuredFrameLabel}</span><span>{project.title}</span></figcaption>
      </figure>

      <section className="cta-section">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h5 className="section-subtitle">{t.projectDetails.ctaTag}</h5>
          <h2 className="cta-title">{t.projectDetails.ctaTitle}</h2>
          <Paragraph className="cta-text">{t.projectDetails.ctaDesc}</Paragraph>
          <a href="mailto:ilhamnurrohman74@gmail.com">
            <Button type="primary" size="large" className="cta-button">
              {t.projectDetails.ctaButton}
            </Button>
          </a>
        </motion.div>
      </section>

      <section className="next-project-section" style={{ backgroundColor: nextProject.heroColor }}>
        <Link href={`/projects/${nextId}`} className="next-project-link">
          <motion.div
            className="next-project-content"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            whileHover={{ scale: 0.98 }}
            transition={{ duration: 0.5 }}
          >
            <span className="next-label">{t.projectDetails.nextProjectTag}</span>
            <h2 className="next-title">{nextProject.title}</h2>
            <span className="next-arrow" aria-hidden="true">↗</span>
          </motion.div>
        </Link>
      </section>
    </main>
  );
}
