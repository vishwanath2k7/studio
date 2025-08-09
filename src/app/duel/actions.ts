
'use server';

import { selectOpponentSpell } from "@/ai/flows/ai-opponent-spell-selection";

const opponentSpells = [
    { name: 'Stupefy', minDamage: 8, maxDamage: 15 },
    { name: 'Incendio', minDamage: 12, maxDamage: 20 },
    { name: 'Expelliarmus', minDamage: 5, maxDamage: 10 },
    { name: 'Petrificus Totalus', minDamage: 10, maxDamage: 18 },
];

function getRandomDamage(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export async function handleOpponentTurn(
    playerLastSpell: string,
    playerHealth: number,
    opponentHealth: number
) {
    try {
        const aiResponse = await selectOpponentSpell({
            availableSpells: opponentSpells.map(s => s.name),
            playerLastSpell: playerLastSpell || 'None',
            playerHealth,
            opponentHealth,
        });

        const chosenSpell = opponentSpells.find(s => s.name === aiResponse.selectedSpell);

        if (!chosenSpell) {
            // Fallback if AI hallucinates a spell
            const fallbackSpell = opponentSpells[0];
            return {
                opponentSpell: fallbackSpell.name,
                damage: getRandomDamage(fallbackSpell.minDamage, fallbackSpell.maxDamage),
                reasoning: `My apologies, I misspoke. I shall cast ${fallbackSpell.name}!`,
                error: null,
            };
        }
        
        const damage = getRandomDamage(chosenSpell.minDamage, chosenSpell.maxDamage);

        return {
            opponentSpell: chosenSpell.name,
            damage: damage,
            reasoning: aiResponse.reasoning,
            error: null,
        };

    } catch (error) {
        console.error("Error in AI opponent turn:", error);
        // Fallback in case of an API error
        const fallbackSpell = opponentSpells[0];
        return {
            opponentSpell: fallbackSpell.name,
            damage: getRandomDamage(fallbackSpell.minDamage, fallbackSpell.maxDamage),
            reasoning: 'My concentration was broken... a simple Stupefy will have to do!',
            error: 'The opponent is gathering their thoughts...',
        };
    }
}
