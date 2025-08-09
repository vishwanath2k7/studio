import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';

export function PageHeader({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <header className="relative py-8">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 md:left-8">
        <Button asChild variant="ghost" size="icon" className="h-10 w-10">
          <Link href="/" aria-label="Back to home">
            <ArrowLeft className="size-6" />
          </Link>
        </Button>
      </div>
      <h1 className={cn("text-4xl md:text-5xl font-headline text-primary text-center tracking-wide", className)}>
        {children}
      </h1>
    </header>
  );
}
