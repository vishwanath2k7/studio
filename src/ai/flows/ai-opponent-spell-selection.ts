// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview An AI opponent that selects spells intelligently for wizard duels.
 *
 * - selectOpponentSpell - A function that selects a spell for the AI opponent.
 * - SelectOpponentSpellInput - The input type for the selectOpponentSpell function.
 * - SelectOpponentSpellOutput - The return type for the selectOpponentSpell function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SelectOpponentSpellInputSchema = z.object({
  availableSpells: z
    .array(z.string())
    .describe('The list of spells available to the AI opponent.'),
  playerLastSpell: z
    .string()
    .describe('The last spell cast by the player, if any.'),
  opponentHealth: z.number().describe('The current health of the AI opponent.'),
  playerHealth: z.number().describe('The current health of the player.'),
});
export type SelectOpponentSpellInput = z.infer<typeof SelectOpponentSpellInputSchema>;

const SelectOpponentSpellOutputSchema = z.object({
  selectedSpell: z
    .string()
    .describe('The spell selected by the AI opponent.'),
  reasoning: z
    .string()
    .describe('The AI opponent’s reasoning for selecting the spell.'),
});
export type SelectOpponentSpellOutput = z.infer<typeof SelectOpponentSpellOutputSchema>;

export async function selectOpponentSpell(input: SelectOpponentSpellInput): Promise<SelectOpponentSpellOutput> {
  return selectOpponentSpellFlow(input);
}

const prompt = ai.definePrompt({
  name: 'selectOpponentSpellPrompt',
  input: {schema: SelectOpponentSpellInputSchema},
  output: {schema: SelectOpponentSpellOutputSchema},
  prompt: `You are an expert wizard duel strategist. You are dueling against a player.

  You have access to the following spells: {{availableSpells}}

  The player last cast the following spell: {{playerLastSpell}}

  Your current health is: {{opponentHealth}}
  The player's current health is: {{playerHealth}}

  Based on this information, select the best spell to cast. Explain your reasoning for selecting this spell.

  Return the selected spell and your reasoning in the following format:
  {
    "selectedSpell": "<spell_name>",
    "reasoning": "<reasoning>"
  }`,
});

const selectOpponentSpellFlow = ai.defineFlow(
  {
    name: 'selectOpponentSpellFlow',
    inputSchema: SelectOpponentSpellInputSchema,
    outputSchema: SelectOpponentSpellOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

