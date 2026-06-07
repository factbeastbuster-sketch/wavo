import { create } from 'zustand';

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'agent';
  content: string;
  agent?: string;
  agentStatus?: 'idle' | 'running' | 'complete' | 'failed';
  timestamp: Date;
}

export interface AgentProgress {
  orchestrator: 'idle' | 'running' | 'complete' | 'failed';
  design: 'idle' | 'running' | 'complete' | 'failed';
  content: 'idle' | 'running' | 'complete' | 'failed';
  seo: 'idle' | 'running' | 'complete' | 'failed';
  code: 'idle' | 'running' | 'complete' | 'failed';
  qa: 'idle' | 'running' | 'complete' | 'failed';
}

export interface BuilderState {
  projectId: string | null;
  messages: Message[];
  agentProgress: AgentProgress;
  generatedFiles: Record<string, string>;
  activeFile: string;
  previewUrl: string;
  qaScore: number | null;
  isGenerating: boolean;
  streamedText: string;
  viewportMode: 'desktop' | 'tablet' | 'mobile';
  previewTab: 'preview' | 'code';

  setProjectId: (id: string) => void;
  addMessage: (message: Message) => void;
  setAgentProgress: (agent: keyof AgentProgress, status: 'idle' | 'running' | 'complete' | 'failed') => void;
  setGeneratedFiles: (files: Record<string, string>) => void;
  setActiveFile: (file: string) => void;
  setPreviewUrl: (url: string) => void;
  setQaScore: (score: number | null) => void;
  setIsGenerating: (val: boolean) => void;
  appendStreamedText: (text: string) => void;
  clearStreamedText: () => void;
  setViewportMode: (mode: 'desktop' | 'tablet' | 'mobile') => void;
  setPreviewTab: (tab: 'preview' | 'code') => void;
  resetAgentProgress: () => void;
}

const initialAgentProgress: AgentProgress = {
  orchestrator: 'idle',
  design: 'idle',
  content: 'idle',
  seo: 'idle',
  code: 'idle',
  qa: 'idle',
};

export const useBuilderStore = create<BuilderState>((set) => ({
  projectId: null,
  messages: [],
  agentProgress: initialAgentProgress,
  generatedFiles: {},
  activeFile: 'index.html',
  previewUrl: '',
  qaScore: null,
  isGenerating: false,
  streamedText: '',
  viewportMode: 'desktop',
  previewTab: 'preview',

  setProjectId: (id) => set({ projectId: id }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  setAgentProgress: (agent, status) => set((state) => ({
    agentProgress: { ...state.agentProgress, [agent]: status },
  })),
  setGeneratedFiles: (files) => set({ generatedFiles: files }),
  setActiveFile: (file) => set({ activeFile: file }),
  setPreviewUrl: (url) => set({ previewUrl: url }),
  setQaScore: (score) => set({ qaScore: score }),
  setIsGenerating: (val) => set({ isGenerating: val }),
  appendStreamedText: (text) => set((state) => ({ streamedText: state.streamedText + text })),
  clearStreamedText: () => set({ streamedText: '' }),
  setViewportMode: (mode) => set({ viewportMode: mode }),
  setPreviewTab: (tab) => set({ previewTab: tab }),
  resetAgentProgress: () => set({ agentProgress: initialAgentProgress }),
}));