import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'The Library - Hogwarts Hub',
  description: 'Browse the collection of magical books and resources.',
};

const books = [
  {
    title: "A History of Magic",
    author: "Bathilda Bagshot",
    description: "A comprehensive account of the history of the wizarding world, from ancient times to the late nineteenth century."
  },
  {
    title: "Hogwarts: A History",
    author: "Chroniclus Peverell",
    description: "The definitive guide to the history of Hogwarts School of Witchcraft and Wizardry, its four founders, and its many secrets."
  },
  {
    title: "Fantastic Beasts and Where to Find Them",
    author: "Newt Scamander",
    description: "An indispensable introduction to the magical beasts of the wizarding world, detailing over eighty species."
  },
  {
    title: "Quidditch Through the Ages",
    author: "Kennilworthy Whisp",
    description: "A complete history of the wizarding world's most popular sport, from its origins in the Queerditch Marsh to the modern game."
  },
  {
    title: "Moste Potente Potions",
    author: "Phineas Bourne",
    description: "A dark and powerful book of potions, containing complex and dangerous recipes. Not for the faint of heart."
  },
  {
    title: "The Standard Book of Spells, Grade 1",
    author: "Miranda Goshawk",
    description: "An essential textbook for first-year students, covering the fundamental charms and transfigurations."
  }
]

export default function LibraryPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader>The Library</PageHeader>
      <main className="container mx-auto px-4 pb-16">
        <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
          Silence, please. Welcome to the library. Here you will find a quiet place to study and expand your knowledge of the magical arts. The following volumes are available for your perusal.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {books.map((book) => (
            <Card key={book.title} className="bg-card/50 backdrop-blur-sm border-primary/20">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">{book.title}</CardTitle>
                <CardDescription>by {book.author}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{book.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
