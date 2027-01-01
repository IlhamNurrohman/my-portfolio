'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { DownloadOutlined, FilePdfOutlined, PrinterOutlined, ShareAltOutlined } from '@ant-design/icons';
import { useLanguage } from '@/context/LanguageContext';
import { skillGroups } from '@/data/skills';
import { type Locale, type translations } from '@/data/translations';
import './ResumeViewer.css';

type ResumeLayout = 'executive' | 'ats';
type ResumeJobData = (typeof translations)[Locale]['about']['timeline'][number];
type ResumeProjectData = (typeof translations)[Locale]['projects'][string];
type ResumeContributionData = (typeof translations)[Locale]['gallery']['otherProjects'][number];
type ResumeEducationData = (typeof translations)[Locale]['resume']['educationItems'][number];
type ResumeCopyData = (typeof translations)[Locale]['resume'];

const contact = {
  email: 'ilhamnurrohman74@gmail.com',
  phone: '+62 812 1165 4947',
  linkedin: 'https://www.linkedin.com/in/ilham-nurrohman',
};

function ContactDetails() {
  return (
    <address className="resume-contact-list">
      <a href="mailto:ilhamnurrohman74@gmail.com" aria-label="Kirim email ke Ilham Nurrohman">{contact.email}</a>
      <a href="https://wa.me/6281211654947" target="_blank" rel="noopener noreferrer">{contact.phone}</a>
      <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/ilham-nurrohman</a>
    </address>
  );
}

export default function ResumeViewer() {
  const { locale, setLocale, t } = useLanguage();
  const [layout, setLayout] = useState<ResumeLayout>('executive');
  const [copied, setCopied] = useState(false);
  const [generatingPdf, setGeneratingPdf] = useState(false);
  const projects = Object.values(t.projects);
  const developmentJobs = t.about.timeline.filter((job) => job.company !== 'PT. Ateja Tritunggal');
  const additionalExperience = t.about.timeline.find((job) => job.company === 'PT. Ateja Tritunggal');

  const handleDownloadPdf = async () => {
    if (generatingPdf) return;
    setGeneratingPdf(true);
    try {
      const [{ pdf }, { default: ResumePdfDocument }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('./ResumePdfDocument'),
      ]);
      const blob = await pdf(
        <ResumePdfDocument
          layout={layout}
          resume={t.resume}
          jobs={developmentJobs}
          additionalExperience={additionalExperience}
          skills={skillGroups}
          projects={layout === 'executive' ? projects.slice(0, 4) : projects}
          contributions={layout === 'executive' ? t.gallery.otherProjects.slice(0, 4) : t.gallery.otherProjects}
        />,
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `ilham-nurrohman-cv-${layout}-${locale}.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error('Unable to generate the CV PDF.', error);
    } finally {
      setGeneratingPdf(false);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: t.resume.title, url });
        return;
      }

      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore a dismissed share sheet or unavailable clipboard.
    }
  };

  return (
    <main className="resume-viewer">
      <header className="resume-toolbar">
        <div className="resume-toolbar-main">
          <div className="resume-toolbar-brand">
            <Link className="resume-back" href="/">
              <span aria-hidden="true">←</span>
              {t.resume.back}
            </Link>
            <span className="resume-toolbar-divider" aria-hidden="true" />
            <div className="resume-document-title">
              <FilePdfOutlined aria-hidden="true" />
              <span>{t.resume.title}</span>
              <span className="resume-ready-badge">{t.resume.ready}</span>
            </div>
          </div>

          <div className="resume-toolbar-actions">
            <div className="resume-layout-switch" role="group" aria-label={t.resume.layoutLabel}>
              <button
                type="button"
                aria-pressed={layout === 'executive'}
                onClick={() => setLayout('executive')}
              >
                {t.resume.executiveMode}
              </button>
              <button
                type="button"
                aria-pressed={layout === 'ats'}
                onClick={() => setLayout('ats')}
              >
                {t.resume.atsMode}
              </button>
            </div>
            <div className="resume-locale-switch" role="group" aria-label={t.nav.languageLabel}>
              <button type="button" aria-pressed={locale === 'en'} onClick={() => setLocale('en')}>EN</button>
              <button type="button" aria-pressed={locale === 'id'} onClick={() => setLocale('id')}>ID</button>
            </div>
            <button className="resume-share-button" type="button" onClick={handleShare}>
              <ShareAltOutlined aria-hidden="true" />
              {copied ? t.resume.copied : t.resume.share}
            </button>
            <button className="resume-print-button" type="button" onClick={() => window.print()}>
              <PrinterOutlined aria-hidden="true" />
              {t.resume.print}
            </button>
            <button className="resume-download-button" type="button" onClick={handleDownloadPdf} disabled={generatingPdf}>
              <DownloadOutlined aria-hidden="true" />
              {generatingPdf ? t.resume.preparingPdf : t.resume.downloadPdf}
            </button>
          </div>
        </div>
        <div className="resume-page-size">{t.resume.pageSize}</div>
      </header>

      <div className={`resume-document-stage resume-document-stage--${layout}`}>
        <article className={`resume-paper resume-paper--${layout}`}>
          <header className="resume-cv-header">
            <div className="resume-name-block">
              <h1>Ilham Nurrohman</h1>
              <p>Fullstack Web Developer</p>
            </div>
            <ContactDetails />
          </header>

          {layout === 'executive' ? (
            <div className="resume-executive-content">
              <section className="resume-executive-row">
                <h2>{t.resume.summary}</h2>
                <p className="resume-summary-copy">{t.resume.summaryBody}</p>
              </section>

              <section className="resume-executive-row">
                <h2>{t.resume.skills}</h2>
                <div className="resume-skill-groups">
                  {skillGroups.map((group) => (
                    <div className="resume-skill-group" key={group.category}>
                      <h3>{group.category}</h3>
                      <div className="resume-skill-tags">
                        {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="resume-executive-row">
                <h2>{t.resume.education}</h2>
                <EducationList items={t.resume.educationItems} />
              </section>

              <section className="resume-executive-row">
                <h2>{t.resume.experience}</h2>
                <div className="resume-jobs">
                  {developmentJobs.map((job) => (
                    <ResumeJob
                      key={`${job.company}-${job.period}`}
                      job={job}
                      clientPoints={job.company === 'PT. Bayu Sinergi Solusi' ? t.resume.clientCollaborationPoints : []}
                      clientLabel={t.resume.clientWorkLabel}
                    />
                  ))}
                </div>
              </section>

              {additionalExperience && (
                <section className="resume-executive-row resume-executive-row--additional">
                  <h2>{t.resume.additionalExperience}</h2>
                  <AdditionalExperience job={additionalExperience} />
                </section>
              )}

              <section className="resume-executive-row">
                <h2>{t.resume.selectedProjects}</h2>
                <ProjectList projects={projects.slice(0, 4)} />
              </section>

              <section className="resume-executive-row">
                <h2>{t.resume.contributions}</h2>
                <ContributionList contributions={t.gallery.otherProjects.slice(0, 4)} />
              </section>
            </div>
          ) : (
            <div className="resume-ats-content">
              <ResumeSection title={t.resume.summary}>
                <p className="resume-summary-copy">{t.resume.summaryBody}</p>
              </ResumeSection>

              <ResumeSection title={t.resume.skills}>
                <div className="resume-ats-skills">
                  {skillGroups.map((group) => (
                    <p key={group.category}>
                      <strong>{group.category}:</strong> {group.skills.join(', ')}
                    </p>
                  ))}
                </div>
              </ResumeSection>

              <ResumeSection title={t.resume.education}>
                <EducationList items={t.resume.educationItems} />
              </ResumeSection>

              <ResumeSection title={t.resume.experience}>
                <div className="resume-jobs">
                  {developmentJobs.map((job) => (
                    <ResumeJob
                      key={`${job.company}-${job.period}`}
                      job={job}
                      clientPoints={job.company === 'PT. Bayu Sinergi Solusi' ? t.resume.clientCollaborationPoints : []}
                      clientLabel={t.resume.clientWorkLabel}
                    />
                  ))}
                </div>
              </ResumeSection>

              {additionalExperience && (
                <ResumeSection title={t.resume.additionalExperience} className="resume-ats-section--additional">
                  <AdditionalExperience job={additionalExperience} />
                </ResumeSection>
              )}

              <ResumeSection title={t.resume.selectedProjects}>
                <ProjectList projects={projects} />
              </ResumeSection>

              <ResumeSection title={t.resume.contributions}>
                <ContributionList contributions={t.gallery.otherProjects} />
              </ResumeSection>
            </div>
          )}
        </article>
        <PrintResumeDocument
          layout={layout}
          resume={t.resume}
          jobs={developmentJobs}
          additionalExperience={additionalExperience}
          projects={projects}
          contributions={t.gallery.otherProjects}
        />
      </div>
    </main>
  );
}

function ResumeJob({
  job,
  clientPoints = [],
  clientLabel,
}: {
  job: ResumeJobData;
  clientPoints?: string[];
  clientLabel: string;
}) {
  return (
    <article className="resume-job">
      <div className="resume-job-heading">
        <h3>{job.role}<span> · {job.company}</span></h3>
        <p>{job.period}</p>
      </div>
      <ul>
        {job.points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      {clientPoints.length > 0 && (
        <div className="resume-job-detail-group">
          <h4>{clientLabel}</h4>
          <ul>{clientPoints.map((point) => <li key={point}>{point}</li>)}</ul>
        </div>
      )}
    </article>
  );
}

function AdditionalExperience({ job }: { job: ResumeJobData }) {
  return (
    <div className="resume-additional-experience">
      <h3>{job.role}<span> · {job.company}</span></h3>
      <span className="resume-additional-experience-period">{job.period}</span>
    </div>
  );
}

function ProjectList({ projects }: { projects: ResumeProjectData[] }) {
  return (
    <ul className="resume-project-list">
      {projects.map((project) => (
        <li key={project.title}>
          <strong>{project.title}</strong>
          <span>{project.category}</span>
          {project.features[0] && <p>{project.features[0]}</p>}
        </li>
      ))}
    </ul>
  );
}

function ContributionList({ contributions }: { contributions: ResumeContributionData[] }) {
  return (
    <ul className="resume-contribution-list">
      {contributions.map((contribution) => (
        <li key={`${contribution.name}-${contribution.client}`}>
          <strong>{contribution.name}</strong>
          <span>{contribution.client} · {contribution.role}</span>
        </li>
      ))}
    </ul>
  );
}

function EducationList({ items }: { items: ResumeEducationData[] }) {
  return (
    <div className="resume-education-list">
      {items.map((item) => (
        <article className="resume-education-item" key={item.program}>
          <div className="resume-education-heading">
            <h3>{item.program}</h3>
            <span>{item.period}</span>
          </div>
          <p>{item.institution}</p>
        </article>
      ))}
    </div>
  );
}

function ResumeSection({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`resume-ats-section ${className ?? ''}`}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function PrintResumeDocument({
  layout,
  resume,
  jobs,
  additionalExperience,
  projects,
  contributions,
}: {
  layout: ResumeLayout;
  resume: ResumeCopyData;
  jobs: ResumeJobData[];
  additionalExperience?: ResumeJobData;
  projects: ResumeProjectData[];
  contributions: ResumeContributionData[];
}) {
  const selectedProjects = layout === 'executive' ? projects.slice(0, 4) : projects;
  const selectedContributions = layout === 'executive' ? contributions.slice(0, 4) : contributions;
  const skills = (
    <div className="resume-print-skills">
      {skillGroups.map((group) => (
        <p key={group.category}><strong>{group.category}:</strong> {group.skills.join(', ')}</p>
      ))}
    </div>
  );
  const education = (
    <div className="resume-print-education-list">
      {resume.educationItems.map((item) => (
        <div className="resume-print-education" key={item.program}>
          <div><h3>{item.program}</h3><p>{item.institution}</p></div>
          <span>{item.period}</span>
        </div>
      ))}
    </div>
  );
  const experience = (
    <div className="resume-print-jobs">
      {jobs.map((job) => (
        <div className="resume-print-job" key={`${job.company}-${job.period}`}>
          <div className="resume-print-job-heading"><h3>{job.role}<span> · {job.company}</span></h3><span>{job.period}</span></div>
          <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
          {job.company === 'PT. Bayu Sinergi Solusi' && (
            <div className="resume-print-client-work">
              <h4>{resume.clientWorkLabel}</h4>
              <ul>{resume.clientCollaborationPoints.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
  const projectsContent = (
    <div className="resume-print-items">
      {selectedProjects.map((project) => (
        <div className="resume-print-item" key={project.title}>
          <h3>{project.title}</h3><p className="resume-print-item-meta">{project.category}</p>
          {project.features[0] && <p>{project.features[0]}</p>}
        </div>
      ))}
    </div>
  );
  const contributionsContent = (
    <div className="resume-print-items">
      {selectedContributions.map((item) => (
        <div className="resume-print-item" key={`${item.name}-${item.client}`}>
          <h3>{item.name}</h3><p className="resume-print-item-meta">{item.client} · {item.role}</p>
        </div>
      ))}
    </div>
  );

  return (
    <article className={`resume-print-document resume-print-document--${layout}`}>
      <header className="resume-print-header">
        <div className="resume-print-identity"><h1>Ilham Nurrohman</h1><p>Fullstack Web Developer</p></div>
        <address>
          <a href="mailto:ilhamnurrohman74@gmail.com">ilhamnurrohman74@gmail.com</a>
          <a href="https://wa.me/6281211654947">+62 812 1165 4947</a>
          <a href="https://www.linkedin.com/in/ilham-nurrohman">linkedin.com/in/ilham-nurrohman</a>
        </address>
      </header>
      {layout === 'executive' ? (
        <div className="resume-print-executive-content">
          <PrintRow title={resume.summary}><p>{resume.summaryBody}</p></PrintRow>
          <PrintRow title={resume.skills}>{skills}</PrintRow>
          <PrintRow title={resume.education}>{education}</PrintRow>
          <PrintRow title={resume.experience}>{experience}</PrintRow>
          {additionalExperience && <PrintRow title={resume.additionalExperience} className="resume-print-additional"><PrintAdditionalExperience job={additionalExperience} /></PrintRow>}
          <PrintRow title={resume.selectedProjects}>{projectsContent}</PrintRow>
          <PrintRow title={resume.contributions}>{contributionsContent}</PrintRow>
        </div>
      ) : (
        <div className="resume-print-ats-content">
          <PrintSection title={resume.summary}><p>{resume.summaryBody}</p></PrintSection>
          <PrintSection title={resume.skills}>{skills}</PrintSection>
          <PrintSection title={resume.education}>{education}</PrintSection>
          <PrintSection title={resume.experience}>{experience}</PrintSection>
          {additionalExperience && <PrintSection title={resume.additionalExperience} className="resume-print-additional"><PrintAdditionalExperience job={additionalExperience} /></PrintSection>}
          <PrintSection title={resume.selectedProjects}>{projectsContent}</PrintSection>
          <PrintSection title={resume.contributions}>{contributionsContent}</PrintSection>
        </div>
      )}
    </article>
  );
}

function PrintRow({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return <section className={`resume-print-row ${className ?? ''}`}><h2>{title}</h2><div>{children}</div></section>;
}

function PrintSection({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return <section className={`resume-print-section ${className ?? ''}`}><h2>{title}</h2><div>{children}</div></section>;
}

function PrintAdditionalExperience({ job }: { job: ResumeJobData }) {
  return <div className="resume-print-additional-experience"><h3>{job.role}<span> · {job.company}</span></h3><span>{job.period}</span></div>;
}
