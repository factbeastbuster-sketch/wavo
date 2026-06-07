import { callClaude } from './claude';
import { GeneratedFiles, QAResult } from './types';

const SYSTEM_PROMPT = `You are a senior QA engineer. Review the generated website code for issues.

Check for:
1. Unclosed HTML tags
2. Missing alt attributes on images
3. Any placeholder text (Lorem Ipsum)
4. Mobile responsiveness issues
5. JavaScript errors
6. Color contrast issues
7. Accessibility issues

Return ONLY valid JSON with structure:
{
  "passed": boolean,
  "score": number (0-100),
  "issues": [{ "type": "error" | "warning", "message": string, "line": number | null }],
  "fixes": [{ "file": string, "original": string, "replacement": string }],
  "correctedFiles": { "index.html": string }
}

If score < 80, set passed to false and provide fixes and correctedFiles with the fixed version.`;

export async function qaAgent(files: GeneratedFiles): Promise<QAResult> {
  const response = await callClaude(
    [{ role: 'user', content: `Review this website code:\n\n${JSON.stringify(files)}` }],
    { system: SYSTEM_PROMPT, temperature: 0.2 }
  );

  const cleaned = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  return JSON.parse(cleaned) as QAResult;
}