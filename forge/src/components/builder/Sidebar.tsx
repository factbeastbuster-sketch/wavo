'use client';

import { useBuilderStore } from '@/lib/stores/builder-store';
import { FileCode, Plus } from 'lucide-react';

export function Sidebar() {
  const { generatedFiles, activeFile, setActiveFile } = useBuilderStore();

  const fileNames = Object.keys(generatedFiles);

  return (
    <div className="w-[220px] bg-bg-surface border-r border-border-dim flex flex-col h-full">
      {/* Files */}
      <div className="flex-1 p-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-mono text-text-muted uppercase tracking-wider">Files</h3>
          <button className="text-text-muted hover:text-text-secondary transition-colors">
            <Plus size={12} />
          </button>
        </div>
        <div className="space-y-0.5">
          {fileNames.length > 0 ? (
            fileNames.map((name) => (
              <button
                key={name}
                onClick={() => setActiveFile(name)}
                className={`w-full flex items-center gap-2 px-3 py-1.5 rounded text-sm transition-all duration-150 ${
                  activeFile === name
                    ? 'bg-bg-hover text-text-primary border-l-2 border-l-white'
                    : 'text-text-muted hover:text-text-secondary hover:bg-bg-hover/50 border-l-2 border-l-transparent'
                }`}
              >
                <FileCode size={13} />
                <span className="font-mono text-xs">{name}</span>
              </button>
            ))
          ) : (
            <div className="text-xs text-text-muted px-3 py-2">
              No files yet. Generate a website to see files.
            </div>
          )}
        </div>
      </div>

      {/* Versions */}
      <div className="p-3 border-t border-border-dim">
        <h3 className="text-xs font-mono text-text-muted uppercase tracking-wider mb-3">Versions</h3>
        <div className="text-xs text-text-muted">
          Version history will appear here.
        </div>
      </div>
    </div>
  );
}