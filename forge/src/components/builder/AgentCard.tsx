'use client';

import { cn } from '@/lib/utils/cn';
import { motion } from 'framer-motion';

const agentLabels: Record<string, string> = {
  orchestrator: 'Orchestrator',
  design: 'Design Agent',
  content: 'Content Agent',
  seo: 'SEO Agent',
  code: 'Code Agent',
  qa: 'QA Agent',
};

const agentIcons: Record<string, string> = {
  orchestrator: '⚡',
  design: '🎨',
  content: '✍️',
  seo: '🔍',
  code: '💻',
  qa: '✅',
};

interface AgentCardProps {
  agent: string;
  status: 'idle' | 'running' | 'complete' | 'failed';
}

export function AgentCard({ agent, status }: AgentCardProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 px-3.5 py-2.5 rounded-lg border-l transition-all duration-150',
        'bg-bg-surface border border-border-base',
        status === 'running' && 'border-l-border-bright',
        status === 'complete' && 'border-l-green',
        status === 'failed' && 'border-l-red',
        status === 'idle' && 'border-l-border-dim opacity-50'
      )}
    >
      <span className="text-sm">{agentIcons[agent] || '⚙️'}</span>
      <div className="flex-1 min-w-0">
        <div className="text-sm text-text-primary font-medium">{agentLabels[agent] || agent}</div>
        <div className="text-xs text-text-muted mt-0.5">
          {status === 'idle' && 'Waiting...'}
          {status === 'running' && 'Processing...'}
          {status === 'complete' && 'Complete'}
          {status === 'failed' && 'Failed'}
        </div>
      </div>
      <div className="flex-shrink-0">
        {status === 'idle' && <span className="text-text-disabled text-sm">◻</span>}
        {status === 'running' && (
          <motion.span
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-text-secondary text-sm"
          >
            ◻
          </motion.span>
        )}
        {status === 'complete' && <span className="text-green text-sm">◻</span>}
        {status === 'failed' && <span className="text-red text-sm">◻</span>}
      </div>
    </div>
  );
}