import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: 'Hogwarts Hub',
  description: 'A magical experience inspired by the world of Harry Potter.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-[url('https://i.pinimg.com/originals/a8/2c/84/a82c84e3418589b25139a656723e41db.jpg')] bg-cover bg-fixed bg-center">
        <div className="bg-background/80 backdrop-blur-sm min-h-screen">
          {children}
        </div>
        <Toaster />
      </body>
    </html>
  );
}
