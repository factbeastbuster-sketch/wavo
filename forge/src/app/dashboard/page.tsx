'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useUser, useAuth } from '@clerk/nextjs';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Plus, FileText, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface Project {
  id: string;
  name: string;
  description?: string;
  deployUrl?: string;
  createdAt: string;
  updatedAt: string;
  files: Record<string, string>;
}

export default function DashboardPage() {
  const { isLoaded, isSignedIn, user } = useUser();
  const { signOut } = useAuth();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push('/sign-in');
      return;
    }
    if (isLoaded) {
      fetchProjects();
    }
  }, [isLoaded, isSignedIn, router]);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      setProjects(data.projects || []);
    } catch (e) {
      console.error('Failed to fetch projects', e);
    } finally {
      setLoading(false);
    }
  };

  const createProject = async () => {
    if (!newProjectName.trim()) return;
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newProjectName, description: newProjectDesc }),
      });
      const data = await res.json();
      router.push(`/builder/${data.project.id}`);
    } catch (e) {
      console.error('Failed to create project', e);
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <div className="w-5 h-5 border border-border-base border-t-text-secondary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-base">
      {/* Topbar */}
      <header className="h-12 border-b border-border-dim flex items-center justify-between px-6">
        <Logo size="sm" />
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => router.push('/templates')}>Templates</Button>
          <Button variant="ghost" size="sm" onClick={() => router.push('/pricing')}>Pricing</Button>
          <Button variant="ghost" size="sm" onClick={() => signOut()}>Sign Out</Button>
          <div className="w-7 h-7 rounded-full bg-bg-elevated border border-border-base flex items-center justify-center overflow-hidden">
            {user?.imageUrl ? (
              <Image src={user.imageUrl} alt="" width={28} height={28} className="w-full h-full object-cover" />
            ) : (
              <span className="text-xs font-mono text-text-muted">{user?.firstName?.charAt(0) || '?'}</span>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-medium text-text-primary">Dashboard</h1>
            <p className="text-sm text-text-secondary mt-1">
              {projects.length} project{projects.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Button variant="primary" className="gap-2" onClick={() => setShowNewProject(true)}>
            <Plus size={14} /> New Project
          </Button>
        </div>

        {/* Project Grid or Empty State */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-5 h-5 border border-border-base border-t-text-secondary rounded-full animate-spin" />
          </div>
        ) : projects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 mx-auto rounded-2xl bg-bg-surface border border-border-base flex items-center justify-center mb-4">
              <FileText size={28} className="text-text-muted" />
            </div>
            <h2 className="text-lg font-medium text-text-primary">No projects yet</h2>
            <p className="text-sm text-text-secondary mt-1 mb-6">Create your first project and start building with AI.</p>
            <Button variant="primary" className="gap-2" onClick={() => setShowNewProject(true)}>
              <Plus size={14} /> Create Your First Project
            </Button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => router.push(`/builder/${project.id}`)}
                className="p-5 rounded-lg bg-bg-surface border border-border-base hover:border-border-strong hover:bg-bg-elevated cursor-pointer transition-all duration-150 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-bg-elevated border border-border-base flex items-center justify-center">
                    <FileText size={16} className="text-text-secondary" />
                  </div>
                  <Badge variant="default" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    Open
                  </Badge>
                </div>
                <h3 className="text-md font-medium text-text-primary mb-1">{project.name}</h3>
                {project.description && (
                  <p className="text-sm text-text-secondary line-clamp-2 mb-3">{project.description}</p>
                )}
                <div className="flex items-center gap-2 text-xs text-text-muted">
                  <Clock size={12} />
                  {formatDate(project.updatedAt)}
                  {project.deployUrl && (
                    <>
                      <span className="text-border-dim">·</span>
                      <span className="text-green">Deployed</span>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {/* New Project Dialog */}
      <Dialog open={showNewProject} onClose={() => setShowNewProject(false)} title="New Project">
        <div className="space-y-4">
          <Input
            label="Project Name"
            placeholder="e.g. My Landing Page"
            value={newProjectName}
            onChange={(e) => setNewProjectName(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') createProject(); }}
          />
          <Input
            label="Description (optional)"
            placeholder="What kind of website are you building?"
            value={newProjectDesc}
            onChange={(e) => setNewProjectDesc(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setShowNewProject(false)}>Cancel</Button>
            <Button variant="primary" onClick={createProject} disabled={!newProjectName.trim()}>
              Create Project
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}