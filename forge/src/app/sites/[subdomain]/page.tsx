import { prisma } from '@/lib/db/prisma';
import { notFound } from 'next/navigation';

export default async function SitePage({
  params,
}: {
  params: Promise<{ subdomain: string }>;
}) {
  const { subdomain } = await params;
  const project = await prisma.project.findUnique({
    where: { subdomain },
    select: { files: true, name: true, isPublic: true },
  });

  if (!project || !project.isPublic) {
    notFound();
  }

  const files = project.files ? JSON.parse(project.files) as Record<string, string> : null;
  const html = files?.['index.html'] || '<html><body><h1>No content</h1></body></html>';

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}