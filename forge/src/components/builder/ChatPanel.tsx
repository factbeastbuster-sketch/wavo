'use client';

import { useRef, useEffect, useState } from 'react';
import { useBuilderStore } from '@/lib/stores/builder-store';
import { AgentCard } from './AgentCard';
import { MessageBubble } from './MessageBubble';
import { Send, Loader2 } from 'lucide-react';

interface ChatPanelProps {
  projectId: string;
}

export function ChatPanel({ projectId }: ChatPanelProps) {
  const {
    messages, agentProgress, streamedText, isGenerating, addMessage,
    setAgentProgress, setGeneratedFiles, setQaScore, setIsGenerating,
    appendStreamedText, clearStreamedText, resetAgentProgress,
  } = useBuilderStore();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamedText]);

  const handleSubmit = async () => {
    if (!input.trim() || isGenerating) return;

    const userMessage = input.trim();
    setInput('');
    addMessage({ id: Date.now().toString(), role: 'user', content: userMessage, timestamp: new Date() });
    clearStreamedText();
    resetAgentProgress();
    setIsGenerating(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMessage, projectId }),
      });

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No reader');

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6).trim();
          if (!data) continue;

          try {
            const parsed = JSON.parse(data);

            if (parsed.text) {
              if (parsed.text === '[DONE]') continue;
              appendStreamedText(parsed.text);
            } else if (parsed.type === 'agent_start') {
              setAgentProgress(parsed.data.agent as keyof typeof agentProgress, 'running');
            } else if (parsed.type === 'agent_complete') {
              setAgentProgress(parsed.data.agent as keyof typeof agentProgress, 'complete');
            } else if (parsed.type === 'complete') {
              setGeneratedFiles(parsed.data.files as Record<string, string>);
              setQaScore(parsed.data.qaScore);
            } else if (parsed.type === 'error') {
              addMessage({ id: Date.now().toString(), role: 'assistant', content: `Error: ${parsed.data.message}`, timestamp: new Date() });
            }
          } catch {
            // skip
          }
        }
      }

      if (streamedText) {
        addMessage({ id: Date.now().toString(), role: 'assistant', content: streamedText, timestamp: new Date() });
        clearStreamedText();
      }
    } catch {
      addMessage({ id: Date.now().toString(), role: 'assistant', content: 'Failed to generate. Please try again.', timestamp: new Date() });
    } finally {
      setIsGenerating(false);
    }
  };

  const agentEntries = Object.entries(agentProgress) as [string, typeof agentProgress[keyof typeof agentProgress]][];

  return (
    <div className="flex flex-col h-full bg-bg-base border-r border-border-dim">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4 space-y-1">
        {messages.length === 0 && !streamedText && (
          <div className="flex flex-col items-center justify-center h-full px-6 text-center">
            <div className="w-12 h-12 rounded-xl bg-bg-surface border border-border-base flex items-center justify-center mb-4">
              <Send size={20} className="text-text-muted" />
            </div>
            <h3 className="text-md font-medium text-text-primary mb-1">Describe your website</h3>
            <p className="text-sm text-text-secondary max-w-sm">
              Tell Forge what you want to build in natural language. For example: &ldquo;Build a modern landing page for a SaaS product.&rdquo;
            </p>
          </div>
        )}
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {streamedText && (
          <div className="px-4 py-3">
            <div className="max-w-[80%] rounded-lg px-4 py-2.5 bg-bg-surface border border-border-base text-sm text-text-secondary">
              {streamedText}
              <span className="inline-block w-1.5 h-4 bg-text-secondary ml-0.5 animate-pulse" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Agent Progress */}
      {isGenerating && (
        <div className="px-4 py-3 border-t border-border-dim space-y-1.5">
          {agentEntries.map(([agent, status]) => (
            <AgentCard key={agent} agent={agent} status={status} />
          ))}
        </div>
      )}

      {/* Input */}
      <div className="px-4 py-3 border-t border-border-dim">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) handleSubmit(); }}
            placeholder="Describe your website..."
            disabled={isGenerating}
            className="flex-1 h-9 px-3 rounded text-base bg-bg-surface border border-border-base text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-white transition-all duration-150 disabled:opacity-50"
          />
          <button
            onClick={handleSubmit}
            disabled={!input.trim() || isGenerating}
            className="h-9 w-9 flex items-center justify-center rounded bg-[#F7F7F7] text-[#080808] hover:opacity-85 transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {isGenerating ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
}