import React from 'react';
import ProjectDetails from './ProjectDetails';

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return <ProjectDetails id={resolvedParams.id} />;
}
