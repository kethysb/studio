"use client";

import { useRef, useEffect, useState } from 'react';
import { services } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const GRID_SIZE = 15;

export function DnaSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [gridItems, setGridItems] = useState<{ serviceId: string | null }[]>([]);

  useEffect(() => {
    const generateGrid = () => {
      const totalItems = GRID_SIZE * GRID_SIZE;
      const newGridItems: { serviceId: string | null }[] = Array(totalItems).fill({ serviceId: null });

      services.forEach((service) => {
        let placed = false;
        while (!placed) {
          const randomIndex = Math.floor(Math.random() * totalItems);
          if (newGridItems[randomIndex].serviceId === null) {
            newGridItems[randomIndex] = { serviceId: service.id };
            placed = true;
          }
        }
      });
      setGridItems(newGridItems);
    };
    generateGrid();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const grid = gridRef.current;
    if (!grid) return;

    const { left, top } = grid.getBoundingClientRect();
    const mouseX = e.clientX - left;
    const mouseY = e.clientY - top;

    grid.querySelectorAll<HTMLDivElement>('.grid-item').forEach(item => {
      const { left: itemLeft, top: itemTop, width, height } = item.getBoundingClientRect();
      const itemCenterX = (itemLeft - left) + width / 2;
      const itemCenterY = (itemTop - top) + height / 2;

      const distance = Math.sqrt(Math.pow(mouseX - itemCenterX, 2) + Math.pow(mouseY - itemCenterY, 2));
      
      const maxDistance = 300;
      const opacity = Math.max(0, 1 - distance / maxDistance);
      
      const backgroundElement = item.querySelector('.grid-item-bg') as HTMLDivElement;
      if (backgroundElement) {
        backgroundElement.style.opacity = `${opacity * 0.8}`;
      }
    });
  };

  const handleMouseLeave = () => {
    const grid = gridRef.current;
    if (!grid) return;
    grid.querySelectorAll<HTMLDivElement>('.grid-item-bg').forEach(bg => {
      bg.style.opacity = '0';
    });
  };

  const getServiceById = (id: string) => services.find(s => s.id === id);

  return (
    <section className="py-20 md:py-28 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 z-10 relative">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/3">
                 <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-foreground">
                    Nosso DNA Criativo.
                </h2>
                <p className="mt-4 text-muted-foreground md:text-lg">
                    Cada serviço é um cromossomo da nossa criatividade. Passe o mouse para sentir a energia e descubra como combinamos talento e tecnologia para criar resultados únicos.
                </p>
                <Link href="/services" className="inline-flex items-center text-primary font-semibold mt-6 group">
                    Explore todas as nossas especialidades <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
            </div>
            <div className="lg:w-2/3 flex justify-center">
                 <div
                    ref={gridRef}
                    className="relative grid"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
                >
                    {gridItems.map((item, index) => {
                        const service = item.serviceId ? getServiceById(item.serviceId) : null;
                        const Icon = service?.icon;
                        return (
                            <div
                                key={index}
                                className={cn(
                                'grid-item group relative aspect-square flex items-center justify-center border border-border/20 transition-colors duration-300',
                                service ? 'cursor-pointer' : 'cursor-default'
                                )}
                            >
                                <div className="grid-item-bg absolute inset-0 bg-primary/50 transition-opacity duration-300 ease-out" style={{ opacity: 0 }} />
                                {service && Icon && (
                                <div className="relative z-10 flex flex-col items-center">
                                    <Icon className="h-6 w-6 text-foreground transition-transform duration-300 group-hover:scale-125 group-hover:text-primary" />
                                    <span className="absolute top-full mt-2 text-center text-xs text-white bg-foreground px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                        {service.name}
                                    </span>
                                </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
