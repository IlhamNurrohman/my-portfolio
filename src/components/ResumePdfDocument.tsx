import type { ReactNode } from 'react';
import { Document, Link, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { type Locale, type translations } from '@/data/translations';
import type { SkillGroup } from '@/data/skills';

type ResumeLayout = 'executive' | 'ats';
type Job = (typeof translations)[Locale]['about']['timeline'][number];
type Project = (typeof translations)[Locale]['projects'][string];
type Contribution = (typeof translations)[Locale]['gallery']['otherProjects'][number];
type ResumeCopy = (typeof translations)[Locale]['resume'];
type Education = ResumeCopy['educationItems'][number];

export type ResumePdfProps = {
  layout: ResumeLayout;
  resume: ResumeCopy;
  jobs: Job[];
  additionalExperience?: Job;
  skills: SkillGroup[];
  projects: Project[];
  contributions: Contribution[];
};

const styles = StyleSheet.create({
  page: { paddingTop: 42, paddingBottom: 42, paddingHorizontal: 48, backgroundColor: '#ffffff', fontFamily: 'Helvetica', fontSize: 9, lineHeight: 1.42, color: '#292930' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingBottom: 17, marginBottom: 19, borderBottomWidth: 2, borderBottomColor: '#292930' },
  name: { fontSize: 25, fontFamily: 'Helvetica-Bold', letterSpacing: -0.7, color: '#17171c' },
  role: { marginTop: 5, fontSize: 13, fontFamily: 'Helvetica-Bold', color: '#0052cc' },
  contacts: { width: 175, textAlign: 'right', fontSize: 8, color: '#50505a' },
  contact: { marginBottom: 3, color: '#0052cc', textDecoration: 'none' },
  section: { marginBottom: 14 },
  executiveRow: { flexDirection: 'row', marginBottom: 12 },
  gutter: { width: '32%', paddingRight: 14 },
  body: { width: '68%' },
  heading: { fontSize: 8.2, fontFamily: 'Helvetica-Bold', textTransform: 'uppercase', letterSpacing: 0.15, color: '#202027' },
  sectionHeading: { marginBottom: 6, paddingBottom: 4, borderBottomWidth: 1, borderBottomColor: '#d8d8dd', fontSize: 10, fontFamily: 'Helvetica-Bold', textTransform: 'uppercase', color: '#202027' },
  paragraph: { fontSize: 9, lineHeight: 1.5, textAlign: 'left' },
  group: { marginBottom: 7 },
  groupTitle: { marginBottom: 3, fontFamily: 'Helvetica-Bold', fontSize: 9 },
  skillText: { fontSize: 8.5, lineHeight: 1.45 },
  job: { marginBottom: 9 },
  jobHeading: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginBottom: 2 },
  jobTitle: { flex: 1, fontFamily: 'Helvetica-Bold', fontSize: 9.5 },
  period: { fontFamily: 'Helvetica-Bold', fontSize: 8, color: '#0052cc' },
  company: { fontFamily: 'Helvetica', color: '#565660' },
  bullet: { flexDirection: 'row', marginTop: 2, paddingLeft: 7 },
  bulletMark: { width: 8 },
  bulletText: { flex: 1, fontSize: 8.5, lineHeight: 1.4 },
  detailLabel: { marginTop: 5, marginBottom: 2, fontFamily: 'Helvetica-Bold', fontSize: 8.2 },
  item: { marginBottom: 6, paddingBottom: 5, borderBottomWidth: 0.5, borderBottomColor: '#e2e2e7' },
  itemTitle: { fontFamily: 'Helvetica-Bold', fontSize: 8.8 },
  itemMeta: { fontSize: 8, color: '#575761' },
  itemText: { marginTop: 1, fontSize: 8, lineHeight: 1.35 },
  additional: { marginBottom: 8 },
  education: { marginBottom: 8 },
  educationHeading: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  educationTitle: { flex: 1, fontFamily: 'Helvetica-Bold', fontSize: 9 },
  educationInstitution: { marginTop: 2, fontFamily: 'Helvetica-Oblique', fontSize: 8.5, color: '#4b5563' },
  footer: { position: 'absolute', bottom: 19, left: 48, right: 48, textAlign: 'right', color: '#71717b', fontSize: 7 },
});

function BulletList({ items }: { items: string[] }) {
  return <View>{items.map((item) => <View style={styles.bullet} key={item}><Text style={styles.bulletMark}>•</Text><Text style={styles.bulletText}>{item}</Text></View>)}</View>;
}

function JobBlock({ job, clientPoints, clientLabel }: { job: Job; clientPoints: string[]; clientLabel: string }) {
  return (
    <View style={styles.job} wrap={false}>
      <View style={styles.jobHeading}>
        <Text style={styles.jobTitle}>{job.role}<Text style={styles.company}> · {job.company}</Text></Text>
        <Text style={styles.period}>{job.period}</Text>
      </View>
      <BulletList items={job.points} />
      {clientPoints.length > 0 && <><Text style={styles.detailLabel}>{clientLabel}</Text><BulletList items={clientPoints} /></>}
    </View>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <View style={styles.section} wrap minPresenceAhead={26}><Text style={styles.sectionHeading}>{title}</Text>{children}</View>;
}

function EducationList({ items }: { items: Education[] }) {
  return <View>{items.map((item) => <View style={styles.education} key={item.program} wrap={false}><View style={styles.educationHeading}><Text style={styles.educationTitle}>{item.program}</Text><Text style={styles.period}>{item.period}</Text></View><Text style={styles.educationInstitution}>{item.institution}</Text></View>)}</View>;
}

export default function ResumePdfDocument({ layout, resume, jobs, additionalExperience, skills, projects, contributions }: ResumePdfProps) {
  const sections = [
    { title: resume.summary, content: <Text style={styles.paragraph}>{resume.summaryBody}</Text> },
    { title: resume.skills, content: <View>{skills.map((group) => <View style={styles.group} key={group.category}><Text style={styles.groupTitle}>{group.category}</Text><Text style={styles.skillText}>{group.skills.join(', ')}</Text></View>)}</View> },
    { title: resume.education, content: <EducationList items={resume.educationItems} /> },
    { title: resume.experience, content: <View>{jobs.map((job) => <JobBlock key={`${job.company}-${job.period}`} job={job} clientPoints={job.company === 'PT. Bayu Sinergi Solusi' ? resume.clientCollaborationPoints : []} clientLabel={resume.clientWorkLabel} />)}</View> },
  ];

  return (
    <Document title="Ilham Nurrohman - Curriculum Vitae" author="Ilham Nurrohman" subject={layout === 'executive' ? 'Executive Gutter CV' : 'ATS CV'}>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View><Text style={styles.name}>Ilham Nurrohman</Text><Text style={styles.role}>Fullstack Web Developer</Text></View>
          <View style={styles.contacts}>
            <Link src="mailto:ilhamnurrohman74@gmail.com" style={styles.contact}>ilhamnurrohman74@gmail.com</Link>
            <Link src="https://wa.me/6281211654947" style={styles.contact}>+62 812 1165 4947</Link>
            <Link src="https://www.linkedin.com/in/ilham-nurrohman" style={styles.contact}>linkedin.com/in/ilham-nurrohman</Link>
          </View>
        </View>

        {layout === 'executive' ? (
          <View>
            {sections.map((section) => <View style={styles.executiveRow} key={section.title} wrap minPresenceAhead={32}><View style={styles.gutter}><Text style={styles.heading}>{section.title}</Text></View><View style={styles.body}>{section.content}</View></View>)}
            {additionalExperience && <View style={styles.executiveRow} wrap minPresenceAhead={32}><View style={styles.gutter}><Text style={styles.heading}>{resume.additionalExperience}</Text></View><View style={styles.body}><Text style={styles.jobTitle}>{additionalExperience.role} · {additionalExperience.company}</Text><Text style={styles.period}>{additionalExperience.period}</Text></View></View>}
            <View style={styles.executiveRow} wrap minPresenceAhead={32}><View style={styles.gutter}><Text style={styles.heading}>{resume.selectedProjects}</Text></View><View style={styles.body}>{projects.map((project) => <View style={styles.item} key={project.title} wrap={false}><Text style={styles.itemTitle}>{project.title}</Text><Text style={styles.itemMeta}>{project.category}</Text>{project.features[0] && <Text style={styles.itemText}>{project.features[0]}</Text>}</View>)}</View></View>
            <View style={styles.executiveRow} wrap minPresenceAhead={32}><View style={styles.gutter}><Text style={styles.heading}>{resume.contributions}</Text></View><View style={styles.body}>{contributions.map((item) => <View style={styles.item} key={`${item.name}-${item.client}`} wrap={false}><Text style={styles.itemTitle}>{item.name}</Text><Text style={styles.itemMeta}>{item.client} · {item.role}</Text></View>)}</View></View>
          </View>
        ) : (
          <View>
            {sections.map((section) => <Section key={section.title} title={section.title}>{section.content}</Section>)}
            {additionalExperience && <Section title={resume.additionalExperience}><View style={styles.additional}><Text style={styles.jobTitle}>{additionalExperience.role} · {additionalExperience.company}</Text><Text style={styles.period}>{additionalExperience.period}</Text></View></Section>}
            <Section title={resume.selectedProjects}>{projects.map((project) => <View style={styles.item} key={project.title} wrap={false}><Text style={styles.itemTitle}>{project.title}</Text><Text style={styles.itemMeta}>{project.category}</Text>{project.features[0] && <Text style={styles.itemText}>{project.features[0]}</Text>}</View>)}</Section>
            <Section title={resume.contributions}>{contributions.map((item) => <View style={styles.item} key={`${item.name}-${item.client}`} wrap={false}><Text style={styles.itemTitle}>{item.name}</Text><Text style={styles.itemMeta}>{item.client} · {item.role}</Text></View>)}</Section>
          </View>
        )}
        <Text style={styles.footer} render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} fixed />
      </Page>
    </Document>
  );
}
