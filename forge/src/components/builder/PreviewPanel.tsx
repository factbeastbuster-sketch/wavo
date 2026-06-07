'use client';

import { useBuilderStore } from '@/lib/stores/builder-store';
import { Badge } from '@/components/ui/badge';
import { Monitor, Tablet, Smartphone, Code, Eye, RotateCw } from 'lucide-react';
import dynamic from 'next/dynamic';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

export function PreviewPanel() {
  const {
    generatedFiles, activeFile, setActiveFile, qaScore,
    viewportMode, setViewportMode, previewTab, setPreviewTab,
  } = useBuilderStore();

  const files = generatedFiles;
  const fileNames = Object.keys(files);

  const getViewportWidth = () => {
    switch (viewportMode) {
      case 'mobile': return '375px';
      case 'tablet': return '768px';
      default: return '100%';
    }
  };

  const getPreviewContent = () => {
    if (files['index.html']) {
      return files['index.html'];
    }
    return '<html><body style="background:#080808;color:#999;display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;"><p>Generate a website to see the preview</p></body></html>';
  };

  const handleRefresh = () => {
    // Force iframe refresh by toggling key
    const iframe = document.querySelector('iframe');
    if (iframe) {
      iframe.src = '';
      setTimeout(() => { iframe.srcdoc = getPreviewContent(); }, 50);
    }
  };

  return (
    <div className="flex flex-col h-full bg-bg-base">
      {/* Browser Chrome */}
      <div className="flex items-center justify-between h-10 px-4 border-b border-border-dim bg-bg-surface">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-2.5 h-2.5 rounded-full bg-red/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-green/60" />
          </div>
          <div className="flex items-center gap-1 ml-3 px-3 h-6 rounded bg-bg-elevated border border-border-dim text-xs text-text-muted font-mono">
            preview.forge.app
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setViewportMode('desktop')}
            className={`p-1.5 rounded transition-colors ${viewportMode === 'desktop' ? 'text-text-primary bg-bg-hover' : 'text-text-muted hover:text-text-secondary'}`}
          >
            <Monitor size={13} />
          </button>
          <button
            onClick={() => setViewportMode('tablet')}
            className={`p-1.5 rounded transition-colors ${viewportMode === 'tablet' ? 'text-text-primary bg-bg-hover' : 'text-text-muted hover:text-text-secondary'}`}
          >
            <Tablet size={13} />
          </button>
          <button
            onClick={() => setViewportMode('mobile')}
            className={`p-1.5 rounded transition-colors ${viewportMode === 'mobile' ? 'text-text-primary bg-bg-hover' : 'text-text-muted hover:text-text-secondary'}`}
          >
            <Smartphone size={13} />
          </button>
          <div className="w-px h-4 bg-border-dim mx-1" />
          <button
            onClick={() => setPreviewTab('preview')}
            className={`p-1.5 rounded transition-colors ${previewTab === 'preview' ? 'text-text-primary bg-bg-hover' : 'text-text-muted hover:text-text-secondary'}`}
          >
            <Eye size={13} />
          </button>
          <button
            onClick={() => setPreviewTab('code')}
            className={`p-1.5 rounded transition-colors ${previewTab === 'code' ? 'text-text-primary bg-bg-hover' : 'text-text-muted hover:text-text-secondary'}`}
          >
            <Code size={13} />
          </button>
          <button
            onClick={handleRefresh}
            className="p-1.5 rounded text-text-muted hover:text-text-secondary transition-colors"
          >
            <RotateCw size={13} />
          </button>
        </div>
      </div>

      {/* Preview / Code Area */}
      <div className="flex-1 overflow-hidden">
        {previewTab === 'preview' ? (
          <div className="w-full h-full overflow-auto bg-white flex justify-center" style={{ padding: viewportMode !== 'desktop' ? '20px 0' : '0' }}>
            <div style={{ width: getViewportWidth(), height: '100%', transition: 'width 0.2s ease' }}>
              <iframe
                key={viewportMode + Date.now()}
                srcDoc={getPreviewContent()}
                className="w-full h-full border-0"
                title="Preview"
                sandbox="allow-scripts"
              />
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col">
            {/* File Tabs */}
            <div className="flex items-center gap-1 px-3 py-1.5 border-b border-border-dim bg-bg-surface">
              {fileNames.map((name) => (
                <button
                  key={name}
                  onClick={() => setActiveFile(name)}
                  className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                    activeFile === name
                      ? 'text-text-primary bg-bg-hover'
                      : 'text-text-muted hover:text-text-secondary'
                  }`}
                >
                  {name}
                </button>
              ))}
              {fileNames.length === 0 && (
                <span className="text-xs text-text-muted font-mono px-2.5 py-1">No files yet</span>
              )}
            </div>
            {/* Editor */}
            <div className="flex-1">
              {activeFile && files[activeFile] ? (
                <MonacoEditor
                  height="100%"
                  language={activeFile.endsWith('.css') ? 'css' : activeFile.endsWith('.js') ? 'javascript' : 'html'}
                  theme="vs-dark"
                  value={files[activeFile]}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 12,
                    fontFamily: 'Geist Mono, monospace',
                    lineNumbers: 'on',
                    scrollBeyondLastLine: false,
                    padding: { top: 8 },
                    readOnly: true,
                  }}
                />
              ) : (
                <div className="h-full flex items-center justify-center text-sm text-text-muted font-mono">
                  Select a file to view code
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Deploy Bar */}
      <div className="flex items-center justify-between h-10 px-4 border-t border-border-dim bg-bg-surface">
        <div className="flex items-center gap-2">
          <Badge variant="default">HTML</Badge>
          {qaScore !== null && (
            <Badge variant={qaScore >= 80 ? 'success' : qaScore >= 50 ? 'warning' : 'error'}>
              QA: {qaScore}/100
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs text-text-muted">
            <div className={`w-1.5 h-1.5 rounded-full ${Object.keys(files).length > 0 ? 'bg-green' : 'bg-text-disabled'}`} />
            {Object.keys(files).length > 0 ? 'Ready' : 'No site'}
          </div>
        </div>
      </div>
    </div>
  );
}