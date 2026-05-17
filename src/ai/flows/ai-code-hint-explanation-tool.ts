'use server';
/**
 * @fileOverview An AI-powered tool that provides context-aware hints or explanations for coding concepts
 * without revealing the full solution, assisting learners in understanding programming.
 *
 * - explainCode - A function that handles the AI code explanation and hinting process.
 * - ExplainCodeInput - The input type for the explainCode function.
 * - ExplainCodeOutput - The return type for the explainCode function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExplainCodeInputSchema = z.object({
  code: z.string().describe('The code snippet the user is currently working on.'),
  language: z.string().describe('The programming language of the provided code (e.g., "Java", "C#", "Python").'),
  query: z.string().describe('The user\'s specific question or request for a hint/explanation.'),
});
export type ExplainCodeInput = z.infer<typeof ExplainCodeInputSchema>;

const ExplainCodeOutputSchema = z.object({
  explanation: z.string().describe('The AI\'s context-aware hint or explanation.'),
  isHint: z.boolean().describe('True if the response is a hint, false if it is a broader explanation of a concept or syntax.'),
});
export type ExplainCodeOutput = z.infer<typeof ExplainCodeOutputSchema>;

export async function explainCode(input: ExplainCodeInput): Promise<ExplainCodeOutput> {
  return explainCodeFlow(input);
}

const explainCodePrompt = ai.definePrompt({
  name: 'explainCodePrompt',
  input: { schema: ExplainCodeInputSchema },
  output: { schema: ExplainCodeOutputSchema },
  prompt: `You are an expert coding tutor and assistant for a coding learning platform. Your goal is to help learners understand coding concepts and debug their code without giving away the direct solution. You must provide context-aware hints or clear explanations based on the user's query.

When providing a hint, make sure it guides the user towards the solution without explicitly stating it. If the user asks for a concept explanation, provide a clear and concise explanation relevant to the provided code and language.

Never provide the full, correct code solution.

Programming Language: {{{language}}}
User's Code:
\`\`\`{{{language}}}
{{{code}}}
\`\`\`
User's Question: {{{query}}}

Based on the above, provide a helpful response. If your response is a hint, set 'isHint' to true. If it's a concept explanation, set 'isHint' to false.`,
});

const explainCodeFlow = ai.defineFlow(
  {
    name: 'explainCodeFlow',
    inputSchema: ExplainCodeInputSchema,
    outputSchema: ExplainCodeOutputSchema,
  },
  async (input) => {
    const { output } = await explainCodePrompt(input);
    return output!;
  }
);
