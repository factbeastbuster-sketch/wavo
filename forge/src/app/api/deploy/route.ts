import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { getUserByClerkId, getProject, updateProject } from '@/lib/db';

export async function POST(req: NextRequest) {
  const { userId: clerkId } = await auth();
  if (!clerkId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const user = await getUserByClerkId(clerkId);
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  const { projectId } = await req.json();
  const project = await getProject(projectId);
  if (!project) return NextResponse.json({ error: 'Project not found' }, { status: 404 });
  if (project.userId !== user.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  // Generate a unique subdomain
  const base = project.name.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 30);
  const subdomain = `${base}-${project.id.slice(0, 8)}`;
  const deployUrl = `https://${subdomain}.wavoai.app`;

  await updateProject(projectId, {
    subdomain,
    deployUrl,
    deployedAt: new Date(),
    isPublic: true,
  });

  return NextResponse.json({ subdomain, deployUrl });
}