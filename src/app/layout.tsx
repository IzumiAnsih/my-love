
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Starfall Summoner | Aesthetic Gacha Simulator',
  description: 'Experience the magic of summoning with Starfall Summoner. A beautiful gacha simulator for artists and voice actors.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400;0,700;1,400&family=Belleza&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary/30 selection:text-accent">
        {children}
      </body>
    </html>
  );
}
