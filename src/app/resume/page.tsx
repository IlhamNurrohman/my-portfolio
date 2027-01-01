import type { Metadata } from 'next';
import ResumeViewer from '@/components/ResumeViewer';

export const metadata: Metadata = {
  title: 'Curriculum Vitae | Ilham Nurrohman',
  description: 'Curriculum Vitae Ilham Nurrohman.',
};

export default function ResumePage() {
  return <ResumeViewer />;
}
