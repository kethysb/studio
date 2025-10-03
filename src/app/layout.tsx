import type {Metadata} from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from "@/components/ui/toaster"
import { Header } from '@/components/layout/header';

export const metadata: Metadata = {
  title: 'AKQA',
  description: 'The Ideas and Innovation Company.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
      </head>
      <body className={cn("font-sans antialiased", "min-h-screen bg-white")}>
        <Header />
        <main>{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
