'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sidebar } from '@/components/builder/Sidebar';
import { ChatPanel } from '@/components/builder/ChatPanel';
import { PreviewPanel } from '@/components/builder/PreviewPanel';
import { useBuilderStore } from '@/lib/stores/builder-store';
import { History, Share2, Cloud, ChevronLeft } from 'lucide-react';

export default function BuilderPage() {
  const params = useParams();
  const router = useRouter();
  const { isLoaded, isSignedIn } = useUser();
  const { setProjectId, generatedFiles, qaScore } = useBuilderStore();

  const pid = params.projectId as string;

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push('/sign-in');
      return;
    }
    setProjectId(pid);
  }, [isLoaded, isSignedIn, pid, setProjectId, router]);

  const handleDeploy = async () => {
    try {
      const res = await fetch('/api/deploy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId: pid }),
      });
      const data = await res.json();
      if (data.deployUrl) {
        alert(`Deployed! Your site is at: ${data.deployUrl}`);
      }
    } catch {
      alert('Failed to deploy. Please try again.');
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <div className="w-5 h-5 border border-border-base border-t-text-secondary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-bg-base overflow-hidden">
      {/* Topbar */}
      <header className="h-12 flex items-center justify-between px-4 border-b border-border-dim bg-bg-surface flex-shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/dashboard')}
            className="text-text-muted hover:text-text-secondary transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <Logo size="sm" showText={false} />
          <div className="w-px h-4 bg-border-dim" />
          <span className="text-sm text-text-primary font-medium">Project</span>
          <Badge variant="default">HTML</Badge>
          {qaScore !== null && (
            <Badge variant={qaScore >= 80 ? 'success' : qaScore >= 50 ? 'warning' : 'error'}>
              QA: {qaScore}/100
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm"><History size={13} /> History</Button>
          <Button variant="ghost" size="sm"><Share2 size={13} /> Share</Button>
          <Button
            variant="primary"
            size="sm"
            className="gap-1.5"
            onClick={handleDeploy}
            disabled={Object.keys(generatedFiles).length === 0}
          >
            <Cloud size={13} /> Deploy
          </Button>
        </div>
      </header>

      {/* 3-Panel Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Chat Panel */}
        <div className="flex-1 min-w-0 overflow-hidden" style={{ maxWidth: '55%' }}>
          <ChatPanel projectId={pid} />
        </div>

        {/* Preview Panel */}
        <div className="flex-[0.45] min-w-0 overflow-hidden border-l border-border-dim">
          <PreviewPanel />
        </div>
      </div>
    </div>
  );
}