import { callClaude } from './claude';
import { ProjectBrief, DesignTokens } from './types';

const SYSTEM_PROMPT = `You are a world-class UI/UX designer. Return ONLY valid JSON with this exact structure:
{
  "primaryColor": string,
  "secondaryColor": string,
  "accentColor": string,
  "bgColor": string,
  "surfaceColor": string,
  "textColors": { "heading": string, "body": string, "muted": string },
  "headingFont": string,
  "bodyFont": string,
  "borderRadius": string,
  "spacing": string,
  "designStyle": "modern" | "minimal" | "brutalist" | "glassmorphism" | "neumorphism",
  "shadowStyle": "none" | "soft" | "medium" | "hard",
  "animationLevel": "none" | "subtle" | "medium" | "extravagant",
  "layoutPattern": "single-column" | "grid" | "zigzag" | "full-screen",
  "heroStyle": "centered" | "split" | "fullscreen" | "minimal",
  "buttonStyle": "filled" | "outline" | "ghost" | "pill"
}
Return ONLY the JSON object. No markdown. No explanation.`;

export async function designAgent(brief: ProjectBrief): Promise<DesignTokens> {
  const response = await callClaude(
    [{ role: 'user', content: `Create design tokens for: ${JSON.stringify(brief)}` }],
    { system: SYSTEM_PROMPT, temperature: 0.4 }
  );
  return JSON.parse(response) as DesignTokens;
}