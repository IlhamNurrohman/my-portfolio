import React from 'react';
import ProjectDetails from './ProjectDetails';
import { translations } from '@/data/translations';

export function generateStaticParams() {
  return Object.keys(translations.id.projects).map((id) => ({ id }));
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return <ProjectDetails id={resolvedParams.id} />;
}
