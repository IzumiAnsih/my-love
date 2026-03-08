'use server';
/**
 * @fileOverview A Genkit flow for generating thematically appropriate voice line suggestions for gacha game characters.
 *
 * - generateVoiceLineIdeas - A function that handles the voice line generation process.
 * - GenerateVoiceLineIdeasInput - The input type for the generateVoiceLineIdeas function.
 * - GenerateVoiceLineIdeasOutput - The return type for the generateVoiceLineIdeas function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateVoiceLineIdeasInputSchema = z.object({
  characterName: z.string().describe("The name of the character."),
  rarity: z.number().int().min(3).max(5).describe("The rarity of the character (3, 4, or 5 stars)."),
});
export type GenerateVoiceLineIdeasInput = z.infer<typeof GenerateVoiceLineIdeasInputSchema>;

const GenerateVoiceLineIdeasOutputSchema = z.object({
  voiceLines: z.array(z.string()).describe("An array of generated voice line suggestions."),
});
export type GenerateVoiceLineIdeasOutput = z.infer<typeof GenerateVoiceLineIdeasOutputSchema>;

export async function generateVoiceLineIdeas(input: GenerateVoiceLineIdeasInput): Promise<GenerateVoiceLineIdeasOutput> {
  return generateVoiceLineIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateVoiceLineIdeasPrompt',
  input: { schema: GenerateVoiceLineIdeasInputSchema },
  output: { schema: GenerateVoiceLineIdeasOutputSchema },
  prompt: `You are a creative writer specializing in gacha game character development. You need to generate thematically appropriate and compelling voice line suggestions for a new character.

Consider the character's name and their rarity to influence the tone, style, and content of the voice lines. For higher rarity characters, the voice lines should feel more epic, unique, or impactful.

Generate 5 distinct voice lines.

Character Name: {{{characterName}}}
Rarity: {{{rarity}}} star`,
});

const generateVoiceLineIdeasFlow = ai.defineFlow(
  {
    name: 'generateVoiceLineIdeasFlow',
    inputSchema: GenerateVoiceLineIdeasInputSchema,
    outputSchema: GenerateVoiceLineIdeasOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
