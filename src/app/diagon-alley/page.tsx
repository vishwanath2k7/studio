import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Diagon Alley - Hogwarts Hub',
  description: 'Explore the shops of Diagon Alley.',
};

const shops = [
  {
    name: "Ollivanders",
    description: "Makers of Fine Wands since 382 B.C. Where every great witch and wizard gets their first wand.",
    image: "https://storage.googleapis.com/gweb-aip-images/prod-public/DcXhYj_ollivanders.png",
    hint: "wands magic"
  },
  {
    name: "Gringotts Wizarding Bank",
    description: "The safest place on earth for anything you want to keep safe. Minting, security, and financial services.",
    image: "https://storage.googleapis.com/gweb-aip-images/prod-public/iGg2U0_gringotts.png",
    hint: "bank vault"
  },
  {
    name: "Flourish and Blotts",
    description: "Your one-stop shop for all required Hogwarts textbooks, spellbooks, and general magical literature.",
    image: "https://storage.googleapis.com/gweb-aip-images/prod-public/uERj0Y_flourish_and_blotts.png",
    hint: "books library"
  },
  {
    name: "Weasleys' Wizard Wheezes",
    description: "A cornucopia of magical jokes, tricks, and contraptions. Guaranteed to cause a bit of mischief.",
    image: "https://storage.googleapis.com/gweb-aip-images/prod-public/yH_d9c_weasleys_wizard_wheezes.png",
    hint: "joke shop"
  },
   {
    name: "The Leaky Cauldron",
    description: "A popular wizarding pub and inn, serving as the gateway between the Muggle world and Diagon Alley.",
    image: "https://storage.googleapis.com/gweb-aip-images/prod-public/YgL8eH_leaky_cauldron.png",
    hint: "pub interior"
  },
  {
    name: "Madam Malkin's Robes for All Occasions",
    description: "The finest robes in the wizarding world, from Hogwarts school uniforms to elegant dress robes.",
    image: "https://storage.googleapis.com/gweb-aip-images/prod-public/f_4h8p_madam_malkins.png",
    hint: "tailor shop"
  },
];

export default function DiagonAlleyPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader>Diagon Alley</PageHeader>
      <main className="container mx-auto px-4 pb-16">
        <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
          Welcome to the bustling, cobbled street of Diagon Alley. Here, witches and wizards buy their potions, wands, and other magical goods. Feel free to browse the storefronts.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {shops.map((shop) => (
            <Card key={shop.name} className="flex flex-col overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/60 transition-colors duration-300">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">{shop.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col">
                <div className="relative w-full aspect-video mb-4 rounded-md overflow-hidden">
                    <Image src={shop.image} alt={`Image of ${shop.name}`} fill style={{ objectFit: 'cover' }} data-ai-hint={shop.hint} />
                </div>
                <CardDescription>{shop.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
