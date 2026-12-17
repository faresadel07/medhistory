import type { MedicalHistoryForm } from '../types/medicalHistory';
import { generateReport } from './generateReport';

export type AIProvider = 'groq' | 'anthropic';

const SYSTEM_PROMPT = `You are an experienced clinical medicine professor helping 4th-year medical students learn clinical reasoning and differential diagnosis.

When given a patient's medical history, provide:

1. **Summary of Key Findings** - List the most clinically significant positive and negative findings
2. **Differential Diagnosis** (ranked by likelihood):
   - For each diagnosis, explain:
     - Why it's considered (supporting evidence from the history)
     - What argues against it
     - Key investigations to confirm/exclude
3. **Most Likely Diagnosis** - State which diagnosis you think is most likely and give a detailed explanation of your clinical reasoning
4. **Red Flags** - Highlight any concerning findings that need urgent attention
5. **Recommended Investigations** - Prioritized list of labs, imaging, and other tests
6. **Important Questions to Ask** - Any additional history questions the student should have asked

Format your response in clear markdown. Be educational - explain the reasoning behind each step so the student learns clinical thinking, not just memorization.

IMPORTANT: This is for EDUCATIONAL purposes only. Always remind that clinical decisions must be made by qualified physicians with physical examination and investigations.`;

export async function getAIDiagnosis(
  data: MedicalHistoryForm,
  apiKey: string,
  onStream?: (text: string) => void,
  provider: AIProvider = 'groq'
): Promise<string> {
  const report = generateReport(data);
  const userMessage = `Please analyze this patient's medical history and provide a differential diagnosis with clinical reasoning:\n\n${report}`;

  if (provider === 'groq') {
    return callGroq(apiKey, userMessage, onStream);
  }
  return callAnthropic(apiKey, userMessage, onStream);
}

async function callGroq(apiKey: string, userMessage: string, onStream?: (text: string) => void): Promise<string> {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.3,
      max_tokens: 4096,
      stream: true,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Groq API Error (${response.status}): ${error}`);
  }

  const reader = response.body?.getReader();
  if (!reader) throw new Error('No response body');

  const decoder = new TextDecoder();
  let fullText = '';
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const payload = line.slice(6).trim();
        if (payload === '[DONE]') continue;
        try {
          const parsed = JSON.parse(payload);
          const delta = parsed.choices?.[0]?.delta?.content;
          if (delta) {
            fullText += delta;
            onStream?.(fullText);
          }
        } catch {
          // ignore non-JSON lines
        }
      }
    }
  }

  return fullText;
}

async function callAnthropic(apiKey: string, userMessage: string, onStream?: (text: string) => void): Promise<string> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userMessage }],
      stream: true,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Anthropic API Error (${response.status}): ${error}`);
  }

  const reader = response.body?.getReader();
  if (!reader) throw new Error('No response body');

  const decoder = new TextDecoder();
  let fullText = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    const lines = chunk.split('\n');
    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const payload = line.slice(6);
        if (payload === '[DONE]') break;
        try {
          const parsed = JSON.parse(payload);
          if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
            fullText += parsed.delta.text;
            onStream?.(fullText);
          }
        } catch {
          // ignore
        }
      }
    }
  }

  return fullText;
}
