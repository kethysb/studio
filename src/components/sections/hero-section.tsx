import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {

  return (
    <section className="relative h-screen min-h-[700px] w-full flex items-center justify-start overflow-hidden">
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-background" />
            <div className="absolute bottom-0 left-[-10%] right-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-primary/20 bg-gradient-to-tr from-primary/20 to-accent/10 blur-[150px] animate-blob" />
            <div className="animation-delay-2000 absolute bottom-[5%] right-[5%] h-[400px] w-[400px] rounded-full bg-accent/20 bg-gradient-to-tr from-accent/20 to-secondary/10 blur-[120px] animate-blob" />
            <div className="animation-delay-4000 absolute bottom-[25%] left-[15%] h-[300px] w-[300px] rounded-full bg-secondary/20 bg-gradient-to-tr from-secondary/20 to-primary/10 blur-[100px] animate-blob" />
        </div>

      <div className="relative z-20 container mx-auto px-4 md:px-6">
        <div className="max-w-2xl text-left text-foreground">
            <h1 className="font-headline text-5xl font-bold md:text-7xl lg:text-8xl leading-tight animate-fade-in-up [animation-delay:0.2s] opacity-0">
            Realidades que Elevam Marcas.
            </h1>
            <p className="mt-6 max-w-xl text-lg md:text-xl text-muted-foreground animate-fade-in-up [animation-delay:0.4s] opacity-0">
            Combinamos inteligência de dados e criatividade para construir marcas que não apenas competem, mas redefinem o mercado.
            </p>
            <div className="animate-fade-in-up [animation-delay:0.6s] opacity-0">
                <Button asChild size="lg" className="mt-8 transition-transform duration-300 hover:scale-105 group">
                    <Link href="#portfolio">Explore nossos cases de sucesso <ArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" /></Link>
                </Button>
            </div>
        </div>
      </div>
    </section>
  );
}
