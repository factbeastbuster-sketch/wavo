import { callClaude } from './claude';
import { ProjectBrief, SEOData } from './types';

const SYSTEM_PROMPT = `You are an SEO specialist. Return ONLY valid JSON with this exact structure:
{
  "metaTitle": string,
  "metaDescription": string,
  "ogTitle": string,
  "ogDescription": string,
  "twitterCard": "summary" | "summary_large_image",
  "canonicalUrl": string,
  "keywords": string[],
  "jsonLd": {},
  "altTexts": string[]
}
Return ONLY the JSON object. No markdown. No explanation.`;

export async function seoAgent(brief: ProjectBrief): Promise<SEOData> {
  const response = await callClaude(
    [{ role: 'user', content: `Generate SEO data for: ${JSON.stringify(brief)}` }],
    { system: SYSTEM_PROMPT, temperature: 0.3 }
  );
  return JSON.parse(response) as SEOData;
}