import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, ShoppingBag, Swords } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Welcome to Hogwarts Hub',
  description: 'Choose your magical adventure: duel a wizard, shop in Diagon Alley, or visit the library.',
};

export default function Home() {
  const navItems = [
    {
      href: '/duel',
      title: 'Wizard Duel',
      description: 'Test your dueling skills against a formidable opponent.',
      icon: <Swords className="size-8 text-primary" />,
    },
    {
      href: '/diagon-alley',
      title: 'Diagon Alley',
      description: 'Browse the magical shops and gather your supplies.',
      icon: <ShoppingBag className="size-8 text-primary" />,
    },
    {
      href: '/library',
      title: 'The Library',
      description: 'Explore a collection of books on magical history and lore.',
      icon: <BookOpen className="size-8 text-primary" />,
    },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background">
      <div className="text-center mb-12">
        <h1 className="font-headline text-6xl md:text-7xl font-bold text-primary tracking-wider">Hogwarts Hub</h1>
        <p className="text-muted-foreground mt-4 text-lg max-w-2xl mx-auto">
          Your portal to the magical world awaits. Choose your path and let the adventure begin.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
        {navItems.map((item) => (
          <Link href={item.href} key={item.title} className="group">
            <Card className="h-full hover:border-primary/80 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 ease-in-out transform hover:-translate-y-2 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-4">
                  {item.icon}
                  <CardTitle className="font-headline text-2xl text-foreground">{item.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
