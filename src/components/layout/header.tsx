import Link from "next/link";
import { Logo } from "@/components/logo";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-white">
      <div className="container mx-auto flex h-24 items-center justify-between px-4 md:px-6">
        <Link href="/">
          <Logo />
          <span className="sr-only">AKQA Home</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="#"
            className="text-sm font-medium text-black transition-colors hover:text-gray-700"
          >
            Work
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-black transition-colors hover:text-gray-700"
          >
            Expertise
          </Link>
           <Link
            href="#"
            className="text-sm font-medium text-black transition-colors hover:text-gray-700"
          >
            Careers
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-black transition-colors hover:text-gray-700"
          >
            Studios
          </Link>
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden text-black">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="grid gap-4 py-6">
               <Link href="/" className="flex items-center mb-6">
                <Logo />
               </Link>
              <Link
                href="#"
                className="flex w-full items-center py-2 text-lg font-medium text-black"
              >
                Work
              </Link>
              <Link
                href="#"
                className="flex w-full items-center py-2 text-lg font-medium text-black"
              >
                Expertise
              </Link>
              <Link
                href="#"
                className="flex w-full items-center py-2 text-lg font-medium text-black"
              >
                Careers
              </Link>
              <Link
                href="#"
                className="flex w-full items-center py-2 text-lg font-medium text-black"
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
