import { prisma } from './prisma';
import type { Prisma } from '@prisma/client';
export { prisma };

export async function createUser(data: { clerkId: string; email: string; name?: string }) {
  return prisma.user.upsert({
    where: { clerkId: data.clerkId },
    update: { email: data.email, name: data.name },
    create: data,
  });
}

export async function getUserByClerkId(clerkId: string) {
  return prisma.user.findUnique({ where: { clerkId } });
}

export async function getUserProjects(userId: string) {
  return prisma.project.findMany({
    where: { userId },
    orderBy: { updatedAt: 'desc' },
  });
}

export async function createProject(data: {
  name: string;
  description?: string;
  userId: string;
  files?: Record<string, string>;
}) {
  return prisma.project.create({
    data: {
      name: data.name,
      description: data.description,
      userId: data.userId,
      files: data.files || {},
    },
  });
}

export async function updateProject(id: string, data: Record<string, unknown>) {
  return prisma.project.update({ where: { id }, data });
}

export async function getProject(id: string) {
  return prisma.project.findUnique({ where: { id } });
}

export async function getProjectBySubdomain(subdomain: string) {
  return prisma.project.findUnique({ where: { subdomain } });
}

export async function saveVersion(data: {
  projectId: string;
  files: Record<string, string>;
  prompt: string;
  agentLog?: Record<string, unknown>;
}) {
  return prisma.version.create({
    data: {
      projectId: data.projectId,
      files: data.files as Prisma.InputJsonValue,
      prompt: data.prompt,
      agentLog: data.agentLog as Prisma.InputJsonValue | undefined,
    },
  });
}