import { callClaude } from './claude';
import { ProjectBrief } from './types';

const SYSTEM_PROMPT = `You are an expert project manager AI. Analyze website building requests and return ONLY valid JSON with this exact structure:
{
  "websiteType": "landing-page" | "portfolio" | "business" | "blog" | "ecommerce" | "saas" | "dashboard",
  "industry": string,
  "businessName": string,
  "location": string,
  "language": string,
  "rtl": boolean,
  "tone": "professional" | "friendly" | "luxury" | "playful" | "minimal",
  "colorMood": "dark" | "light" | "vibrant" | "neutral" | "warm" | "cool",
  "sections": string[],
  "keyFeatures": string[],
  "targetAudience": string,
  "callToAction": string,
  "framework": "html",
  "agentsNeeded": ["design", "content", "seo", "code", "qa"]
}
Return ONLY the JSON object. No markdown. No explanation.`;

export async function orchestratorAgent(userPrompt: string, dna?: Record<string, unknown>): Promise<ProjectBrief> {
  const dnaContext = dna ? `\nUser design DNA: ${JSON.stringify(dna)}` : '';
  const response = await callClaude(
    [{ role: 'user', content: `Build a website for: ${userPrompt}${dnaContext}` }],
    { system: SYSTEM_PROMPT, temperature: 0.3 }
  );
  return JSON.parse(response) as ProjectBrief;
}