import { WizardDuel } from "@/components/wizard-duel";
import { PageHeader } from "@/components/page-header";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Wizard Duel - Hogwarts Hub',
  description: 'Engage in a magical duel against an AI opponent.',
};

export default function DuelPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PageHeader>Wizard Duel</PageHeader>
      <main className="flex-grow container mx-auto px-4 pb-16 flex items-center justify-center">
        <WizardDuel />
      </main>
    </div>
  );
}
