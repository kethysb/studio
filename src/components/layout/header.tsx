import Link from "next/link";
import { Logo } from "@/components/logo";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto flex h-24 items-center justify-between px-4 md:px-6">
        <Link href="/">
          <Logo />
          <span className="sr-only">AKQA Home</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/#home"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Work
          </Link>
          <Link
            href="/services"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Services
          </Link>
           <Link
            href="/#ai-categorizer"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            AI Tools
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Studios
          </Link>
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden text-foreground">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-background">
            <div className="grid gap-4 py-6">
               <Link href="/" className="flex items-center mb-6">
                <Logo />
               </Link>
              <Link
                href="/#home"
                className="flex w-full items-center py-2 text-lg font-medium text-foreground"
              >
                Work
              </Link>
              <Link
                href="/services"
                className="flex w-full items-center py-2 text-lg font-medium text-foreground"
              >
                Services
              </Link>
              <Link
                href="/#ai-categorizer"
                className="flex w-full items-center py-2 text-lg font-medium text-foreground"
              >
                AI Tools
              </Link>
              <Link
                href="#"
                className="flex w-full items-center py-2 text-lg font-medium text-foreground"
              >
                Studios
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

    