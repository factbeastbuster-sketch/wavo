import { NextRequest } from 'next/server';
import { orchestratorAgent, designAgent, contentAgent, seoAgent, codeAgent, qaAgent } from '@/lib/agents';
import { ProjectBrief } from '@/lib/agents/types';

export const runtime = 'edge';

function encoder(text: string): string {
  return `data: ${JSON.stringify({ text })}\n\n`;
}

function agentEvent(type: string, data: unknown): string {
  return `data: ${JSON.stringify({ type, data })}\n\n`;
}

export async function POST(req: NextRequest) {
  const { prompt } = await req.json();

  if (!prompt) {
    return new Response('Missing prompt', { status: 400 });
  }

  const stream = new ReadableStream({
    async start(controller) {
      const send = (text: string) => controller.enqueue(new TextEncoder().encode(text));

      try {
        // Step 1: Orchestrator
        send(agentEvent('agent_start', { agent: 'orchestrator' }));
        send(encoder('🤖 Orchestrator analyzing your request...'));
        const brief: ProjectBrief = await orchestratorAgent(prompt);
        send(agentEvent('agent_complete', { agent: 'orchestrator', data: brief }));

        // Step 2: Design, Content, SEO in parallel
        send(agentEvent('agent_start', { agent: 'design' }));
        send(encoder('🎨 Design agent crafting your visual identity...'));

        send(agentEvent('agent_start', { agent: 'content' }));
        send(encoder('✍️ Content agent writing your copy...'));

        send(agentEvent('agent_start', { agent: 'seo' }));
        send(encoder('🔍 SEO agent optimizing your metadata...'));

        const [design, content, seo] = await Promise.all([
          designAgent(brief).then(r => { send(agentEvent('agent_complete', { agent: 'design', data: r })); return r; }),
          contentAgent(brief).then(r => { send(agentEvent('agent_complete', { agent: 'content', data: r })); return r; }),
          seoAgent(brief).then(r => { send(agentEvent('agent_complete', { agent: 'seo', data: r })); return r; }),
        ]);

        // Step 3: Code Agent
        send(agentEvent('agent_start', { agent: 'code' }));
        send(encoder('💻 Code agent generating your website...'));
        const files = await codeAgent(brief, design, content, seo);
        send(agentEvent('agent_complete', { agent: 'code', data: files }));

        // Step 4: QA Agent
        send(agentEvent('agent_start', { agent: 'qa' }));
        send(encoder('✅ QA agent reviewing code quality...'));
        const qaResult = await qaAgent(files);
        send(agentEvent('agent_complete', { agent: 'qa', data: qaResult }));

        // Send final result
        const finalFiles = qaResult.passed ? files : qaResult.correctedFiles;
        send(agentEvent('complete', {
          files: finalFiles,
          qaScore: qaResult.score,
          brief,
          design,
          content,
          seo,
        }));
        send(encoder('[DONE]'));
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        send(agentEvent('error', { message }));
        send(encoder(`Error: ${message}`));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}