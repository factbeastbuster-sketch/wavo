import { callClaude } from './claude';
import { ProjectBrief, SiteContent } from './types';

const SYSTEM_PROMPT = `You are an expert conversion copywriter. Create compelling website content that drives action. NEVER use Lorem Ipsum. Return ONLY valid JSON with this exact structure:
{
  "siteName": string,
  "tagline": string,
  "hero": { "badge": string, "headline": string, "subheadline": string, "primaryCta": string, "secondaryCta": string },
  "nav": { "links": [{ "label": string, "href": string }] },
  "sections": {},
  "footer": { "tagline": string, "links": [{ "label": string, "href": string }] }
}
Return ONLY the JSON object. No markdown. No explanation.`;

export async function contentAgent(brief: ProjectBrief): Promise<SiteContent> {
  const response = await callClaude(
    [{ role: 'user', content: `Write content for a ${brief.websiteType} website called "${brief.businessName}" in the ${brief.industry} industry. Target audience: ${brief.targetAudience}. Tone: ${brief.tone}. Sections needed: ${brief.sections.join(', ')}.` }],
    { system: SYSTEM_PROMPT, temperature: 0.5 }
  );
  return JSON.parse(response) as SiteContent;
}