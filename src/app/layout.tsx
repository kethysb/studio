import type {Metadata} from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from "@/components/ui/toaster"
import { Header } from '@/components/layout/header';
import { Playfair_Display, PT_Sans } from 'next/font/google'

export const metadata: Metadata = {
  title: 'Aurora Performance',
  description: 'The Ideas and Innovation Company.',
};

const fontPlayfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const fontPTSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pt-sans',
})


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className='dark'>
      <head>
      </head>
      <body className={cn("font-sans antialiased", fontPlayfair.variable, fontPTSans.variable, "min-h-screen bg-background")}>
        <Header />
        <main>{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
