import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { ArrowRight } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/">
          <Logo />
          <span className="sr-only">SynergyFlow Home</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/#portfolio"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Nosso trampo
          </Link>
          <Link
            href="/services"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Serviços
          </Link>
           <Link
            href="/admin/categorize"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Ferramenta de IA
          </Link>
          <Button asChild>
            <Link href="#contact">Vamos conversar <ArrowRight className="ml-2" /></Link>
          </Button>
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Abrir menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="grid gap-4 py-6">
               <Link href="/" className="flex items-center">
                <Logo />
               </Link>
              <Link
                href="/#portfolio"
                className="flex w-full items-center py-2 text-lg font-medium"
              >
                Nosso trampo
              </Link>
              <Link
                href="/services"
                className="flex w-full items-center py-2 text-lg font-medium"
              >
                Serviços
              </Link>
              <Link
                href="/admin/categorize"
                className="flex w-full items-center py-2 text-lg font-medium"
              >
                Ferramenta de IA
              </Link>
              <Button asChild className="mt-4">
                <Link href="#contact">Vamos conversar <ArrowRight className="ml-2" /></Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
