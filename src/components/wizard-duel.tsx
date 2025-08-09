
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { handleOpponentTurn } from '@/app/duel/actions';
import Image from 'next/image';
import { ScrollArea } from './ui/scroll-area';
import { cn } from '@/lib/utils';
import { Heart, Sparkles, Wand } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type GameState = 'start' | 'playing' | 'ended';
type TurnLog = {
  actor: 'Player' | 'Opponent' | 'System';
  message: string;
  spell?: string;
};

const playerSpells = [
  { name: 'Stupefy', minDamage: 10, maxDamage: 15, color: 'bg-red-500/50' },
  { name: 'Expelliarmus', minDamage: 7, maxDamage: 12, color: 'bg-orange-500/50' },
  { name: 'Incendio', minDamage: 14, maxDamage: 22, color: 'bg-yellow-500/50' },
];

const initialHealth = 100;

export function WizardDuel() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [playerHealth, setPlayerHealth] = useState(initialHealth);
  const [opponentHealth, setOpponentHealth] = useState(initialHealth);
  const [turnLog, setTurnLog] = useState<TurnLog[]>([]);
  const [isAttacking, setIsAttacking] = useState(false);
  const [winner, setWinner] = useState<'Player' | 'Opponent' | null>(null);
  const [playerEffect, setPlayerEffect] = useState('');
  const [opponentEffect, setOpponentEffect] = useState('');
  const logScrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (logScrollAreaRef.current) {
        const viewport = logScrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [turnLog]);

  const triggerEffect = (target: 'player' | 'opponent', color: string) => {
    const setEffect = target === 'player' ? setPlayerEffect : setOpponentEffect;
    setEffect(cn('animate-flash', color));
    setTimeout(() => setEffect(''), 500);
  };

  const handleStart = () => {
    setPlayerHealth(initialHealth);
    setOpponentHealth(initialHealth);
    setTurnLog([{ actor: 'System', message: 'The duel begins!' }]);
    setWinner(null);
    setIsAttacking(false);
    setGameState('playing');
  };

  const handleSpellCast = async (spell: (typeof playerSpells)[0]) => {
    if (isAttacking || gameState !== 'playing') return;

    setIsAttacking(true);
    let currentTurnLog: TurnLog[] = [];

    // Player's turn
    const playerDamage = Math.floor(Math.random() * (spell.maxDamage - spell.minDamage + 1)) + spell.minDamage;
    const newOpponentHealth = Math.max(0, opponentHealth - playerDamage);
    setOpponentHealth(newOpponentHealth);
    triggerEffect('opponent', spell.color);
    currentTurnLog.push({ actor: 'Player', spell: spell.name, message: `You cast ${spell.name}, dealing ${playerDamage} damage!` });
    
    if (newOpponentHealth <= 0) {
      setWinner('Player');
      setGameState('ended');
      setTurnLog([...turnLog, ...currentTurnLog, { actor: 'System', message: 'You are victorious!' }]);
      setIsAttacking(false);
      return;
    }
    
    // Opponent's turn
    const { opponentSpell, damage: opponentDamage, reasoning, error } = await handleOpponentTurn(
      spell.name,
      playerHealth,
      newOpponentHealth
    );

    if (error) {
      toast({
          title: "Opponent's Misstep",
          description: error,
          variant: 'destructive',
      });
    }

    const newPlayerHealth = Math.max(0, playerHealth - opponentDamage);
    setPlayerHealth(newPlayerHealth);
    triggerEffect('player', 'bg-purple-500/50');
    currentTurnLog.push({ actor: 'Opponent', spell: opponentSpell, message: `Opponent casts ${opponentSpell}, dealing ${opponentDamage} damage.` });
    if(reasoning) {
        currentTurnLog.push({ actor: 'Opponent', message: `Reasoning: "${reasoning}"`});
    }

    setTurnLog([...turnLog, ...currentTurnLog]);
    
    if (newPlayerHealth <= 0) {
      setWinner('Opponent');
      setGameState('ended');
      setTurnLog([...turnLog, ...currentTurnLog, { actor: 'System', message: 'You have been defeated.' }]);
    }
    
    setIsAttacking(false);
  };

  const WizardCard = ({ name, health, avatar, hint, children, effect }: { name: string, health: number, avatar: string, hint: string, children?: React.ReactNode, effect: string }) => (
    <Card className="w-full max-w-sm text-center bg-card/70 backdrop-blur-sm relative overflow-hidden">
      <div className={cn("absolute inset-0 transition-opacity duration-500 pointer-events-none", effect)}></div>
      <CardHeader>
        <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-primary/50 mb-4">
          <Image src={avatar} alt={name} layout="fill" objectFit="cover" data-ai-hint={hint} />
        </div>
        <CardTitle className="font-headline text-3xl text-primary">{name}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center gap-2 mb-4 text-lg font-bold">
            <Heart className="text-red-500" />
            <span>{health} / {initialHealth}</span>
        </div>
        <Progress value={health} className="w-full h-4" />
        {children}
      </CardContent>
    </Card>
  );

  if (gameState === 'start') {
    return (
      <div className="text-center">
        <h2 className="font-headline text-4xl text-primary mb-4">Ready for a Duel?</h2>
        <p className="text-muted-foreground mb-8">Prove your worth as a witch or wizard.</p>
        <Button onClick={handleStart} size="lg" className="bg-accent hover:bg-accent/80 text-accent-foreground font-bold text-lg py-6 px-8">
          <Wand className="mr-2" /> Start Duel
        </Button>
      </div>
    );
  }
  
  return (
    <div className="w-full max-w-6xl">
        <div className="flex flex-col md:flex-row justify-around items-center gap-8 mb-8">
            <WizardCard name="Player" health={playerHealth} avatar="https://placehold.co/200x200.png" hint="wizard portrait" effect={playerEffect} />
            <div className="text-4xl font-headline text-muted-foreground">VS</div>
            <WizardCard name="Opponent" health={opponentHealth} avatar="https://placehold.co/200x200.png" hint="dark wizard" effect={opponentEffect} />
        </div>

        {gameState === 'playing' && (
            <Card className="bg-card/70 backdrop-blur-sm">
                <CardHeader><CardTitle className="font-headline text-center text-primary">Cast Your Spell</CardTitle></CardHeader>
                <CardContent className="flex justify-center gap-4">
                    {playerSpells.map((spell) => (
                        <Button key={spell.name} onClick={() => handleSpellCast(spell)} disabled={isAttacking} className="font-bold">
                            <Sparkles className="mr-2 size-4" /> {spell.name}
                        </Button>
                    ))}
                </CardContent>
            </Card>
        )}

        {gameState === 'ended' && (
            <div className="text-center p-6 bg-card/70 backdrop-blur-sm rounded-lg">
                <h2 className="font-headline text-4xl text-primary mb-4">
                    {winner === 'Player' ? 'Congratulations, You Won!' : 'Defeated!'}
                </h2>
                <Button onClick={handleStart} size="lg" className="bg-accent hover:bg-accent/80 text-accent-foreground">
                    Play Again
                </Button>
            </div>
        )}

        <ScrollArea className="h-48 w-full bg-card/70 backdrop-blur-sm rounded-lg mt-8 p-4 border border-primary/20" ref={logScrollAreaRef}>
            <div className="flex flex-col gap-2">
            {turnLog.map((log, index) => (
                <div key={index} className={cn("text-sm", {
                    'font-bold text-primary/90': log.actor === 'Player',
                    'italic text-purple-400': log.actor === 'Opponent',
                    'text-center text-muted-foreground': log.actor === 'System'
                })}>
                    {log.spell && <Wand className="inline mr-2 size-4" />}
                    {log.message}
                </div>
            ))}
            {isAttacking && <div className="text-center text-muted-foreground animate-pulse">Opponent is thinking...</div>}
            </div>
        </ScrollArea>
    </div>
  );
}
