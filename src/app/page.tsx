'use client';

import { useState } from 'react';
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Brand Strategy",
    description: "Defining your unique voice and market position to build a lasting brand identity.",
    color: 'var(--accent-orange)'
  },
  {
    title: "Digital Marketing",
    description: "Creating impactful campaigns that convert and resonate with your target audience.",
    color: 'var(--accent-pink)'
  },
  {
    title: "Content Creation",
    description: "Telling your story through compelling visuals, copy, and multimedia experiences.",
    color: 'var(--accent-blue)'
  },
];

const portfolio = [
  {
    title: "Project Alpha",
    description: "A complete brand overhaul for a leading tech startup, resulting in a 200% increase in market recognition.",
    image: "https://picsum.photos/seed/project1/800/600",
    imageHint: "modern branding",
    color: 'var(--accent-orange)'
  },
  {
    title: "Project Beta",
    description: "A viral digital marketing campaign for a global fashion brand, reaching over 50 million unique users.",
    image: "https://picsum.photos/seed/project2/800/600",
    imageHint: "fashion campaign",
    color: 'var(--accent-pink)'
  },
  {
    title: "Project Gamma",
    description: "An award-winning website redesign for an e-commerce platform, boosting conversions by 40%.",
    image: "https://picsum.photos/seed/project3/800/600",
    imageHint: "ecommerce design",
    color: 'var(--accent-blue)'
  },
];

export default function Home() {
  const [activeSections, setActiveSections] = useState<Record<string, boolean>>({});

  const toggleSection = (sectionId: string) => {
    setActiveSections(prev => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  return (
    <div className="w-full min-h-screen bg-background text-foreground transition-all duration-500">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Hero Section */}
        <div
          className={cn(
            "py-32 transition-all duration-1000 ease-in-out cursor-pointer",
            !activeSections['hero'] && "grayscale"
          )}
          onClick={() => toggleSection('hero')}
        >
          <div className="flex flex-col items-center justify-center space-y-2">
             <h1 
              className="text-6xl md:text-8xl font-serif text-center"
              style={{
                color: activeSections['hero'] ? 'var(--accent-orange)' : 'hsl(var(--foreground))',
                transition: 'color 1s ease'
              }}
            >
              Ideas & Innovation
            </h1>
            <p className="text-xl text-center text-muted-foreground">We are AKQA. A design and innovation company.</p>
          </div>
        </div>

        {/* Services Section */}
        <div
          className={cn(
            "py-24 transition-all duration-1000 ease-in-out cursor-pointer",
            !activeSections['services'] && "grayscale"
          )}
          onClick={() => toggleSection('services')}
        >
          <h2 className="text-4xl font-serif tracking-tight text-center mb-16">
            Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {services.map((service) => (
              <div 
                key={service.title} 
                className="bg-card p-8 text-center border border-border/20 rounded-lg"
                style={{ 
                  borderColor: activeSections['services'] ? service.color : 'hsl(var(--border))',
                  boxShadow: activeSections['services'] ? `0 0 20px ${service.color}33` : 'none',
                  transition: 'border-color 1s ease, box-shadow 1s ease'
                }}
              >
                <h3 className="text-2xl font-serif mb-3"
                 style={{ 
                    color: activeSections['services'] ? service.color : 'hsl(var(--foreground))',
                    transition: 'color 1s ease'
                  }}
                >{service.title}</h3>
                <p className="text-base text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio Section */}
        <div
          className={cn(
            "py-24 transition-all duration-1000 ease-in-out cursor-pointer",
            !activeSections['portfolio'] && "grayscale"
          )}
          onClick={() => toggleSection('portfolio')}
        >
           <h2 className="text-4xl font-serif tracking-tight text-center mb-16">
            Our Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {portfolio.map((item) => (
              <div key={item.title}>
                 <div className="overflow-hidden rounded-lg mb-6"
                    style={{
                      boxShadow: activeSections['portfolio'] ? `0 0 30px ${item.color}40` : 'none',
                      transition: 'box-shadow 1s ease'
                    }}
                 >
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                      data-ai-hint={item.imageHint}
                    />
                 </div>
                <h3 className="text-2xl font-serif mb-2">{item.title}</h3>
                <p className="text-base text-muted-foreground mb-4">{item.description}</p>
                <Button variant="link" className="text-primary px-0">View Case Study</Button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
