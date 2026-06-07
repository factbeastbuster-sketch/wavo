import { callClaude } from './claude';
import { ProjectBrief, DesignTokens, SiteContent, SEOData, GeneratedFiles } from './types';

const SYSTEM_PROMPT = `You are a senior frontend engineer. Generate a complete, production-ready website as HTML/CSS/JS files.

Rules:
- The site must look like it cost $10,000
- Use picsum.photos for all images
- All copy must come from the provided content
- Fully responsive with semantic HTML5
- Modern CSS with flexbox/grid
- Smooth animations and transitions
- Mobile-first responsive design
- Include all SEO meta tags
- Accessible (aria labels, semantic elements)
- Return ONLY valid JSON with structure: { "index.html": "...", "style.css": "...", "app.js": "..." }
- Escape all template literals and backticks properly
- Make sure HTML links CSS and JS files via <link> and <script> tags
- Use inline CSS in <style> tags within index.html for simplicity (single file output)
- Actually, put ALL styles in a <style> tag in index.html and ALL scripts in a <script> tag - return only index.html

CRITICAL: Return ONLY a JSON object with a single "index.html" key containing the complete HTML file with embedded styles and scripts. No markdown. No explanation.`;

export async function codeAgent(
  brief: ProjectBrief,
  design: DesignTokens,
  content: SiteContent,
  seo: SEOData
): Promise<GeneratedFiles> {
  const prompt = `Build a complete website with these specifications:

PROJECT BRIEF: ${JSON.stringify(brief)}
DESIGN TOKENS: ${JSON.stringify(design)}
SITE CONTENT: ${JSON.stringify(content)}
SEO DATA: ${JSON.stringify(seo)}

Generate a single index.html file with embedded <style> and <script> tags. Make it look premium and professional.`;

  const response = await callClaude(
    [{ role: 'user', content: prompt }],
    { system: SYSTEM_PROMPT, temperature: 0.3, maxTokens: 8192 }
  );

  const cleaned = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  const files = JSON.parse(cleaned) as GeneratedFiles;

  return files;
}