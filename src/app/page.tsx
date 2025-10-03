'use client';

import { useState } from 'react';
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from 'lucide-react';

const portfolio = [
  {
    title: "Project Alpha",
    description: "A complete brand overhaul for a leading tech startup, resulting in a 200% increase in market recognition.",
    image: "https://images.unsplash.com/photo-1556742044-53c835a6878b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwYXBwJTIwdXNlcnxlbnwwfHx8fDE3NTk1NTYzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "investment app",
    color: 'var(--accent-orange)'
  },
  {
    title: "Project Beta",
    description: "A viral digital marketing campaign for a global fashion brand, reaching over 50 million unique users.",
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGZhc2hpb258ZW58MHx8fHwxNzU5NTU2NDI3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "haute couture",
    color: 'var(--accent-pink)'
  },
  {
    title: "Project Gamma",
    description: "An award-winning website redesign for an e-commerce platform, boosting conversions by 40%.",
    image: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBhdCUyMGRhc2h8ZW58MHx8fHwxNzU5NTU2OTMxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "data analysis",
    color: 'var(--accent-blue)'
  },
];

const processSteps = [
  { title: "Discovery", description: "We start by understanding your brand, goals, and audience to build a solid foundation." },
  { title: "Strategy", description: "Next, we craft a bespoke strategy, outlining the roadmap to achieve your objectives." },
  { title: "Execution", description: "This is where the magic happens. We bring the strategy to life with creative execution." },
  { title: "Optimization", description: "We continuously analyze performance and optimize our approach to maximize results." },
];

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

const differentiators = [
  { title: "Neuroscience", description: "We apply principles of cognitive science to create truly persuasive and memorable brand experiences." },
  { title: "Integrated Solutions", description: "Our strategies are holistic, combining various services to create a cohesive and powerful impact." },
  { title: "Tangible Results", description: "We are obsessed with performance, tracking every metric to ensure our work delivers real business value." },
  { title: "Client Focus", description: "We build deep partnerships, embedding ourselves in your team to understand your real needs and challenges." },
  { title: "Advanced Technology", description: "Leveraging cutting-edge tech and AI to uncover insights and optimize every facet of our campaigns." },
  { title: "Radical Transparency", description: "You see what we see. We provide complete access to our process, data, and results at all times." },
];


export default function Home() {
  const [activeSections, setActiveSections] = useState<Record<string, boolean>>({});

  const toggleSection = (sectionId: string) => {
    setActiveSections(prev => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  return (
    <div className="w-full min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Hero Section */}
        <div
          className={cn(
            "py-32 transition-all duration-1000 ease-in-out",
          )}
          onClick={() => toggleSection('hero')}
        >
          <div className="flex flex-col items-center justify-center space-y-2">
             <h1 
              className={cn(
                "text-6xl md:text-8xl font-serif text-center transition-colors duration-1000",
                !activeSections['hero'] && "grayscale"
                )}
              style={{
                color: activeSections['hero'] ? 'var(--accent-orange)' : 'hsl(var(--foreground))',
              }}
            >
              Aurora Performance
            </h1>
            <p className="text-xl text-center text-muted-foreground">Ideas, Innovation & Performance.</p>
          </div>
        </div>

        {/* Differentiators Section */}
        <div
          className="py-24"
        >
          <h2 className="text-4xl font-serif tracking-tight text-center mb-16">Our Differentiators</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentiators.map((item) => (
              <div 
                key={item.title} 
                className={cn(
                  "p-8 text-left border border-border/20 rounded-lg transition-all duration-700 ease-in-out cursor-pointer",
                  !activeSections[item.title] && "grayscale"
                )}
                onClick={() => toggleSection(item.title)}
                style={{ 
                  borderColor: activeSections[item.title] ? 'var(--accent-blue)' : 'hsl(var(--border))',
                  boxShadow: activeSections[item.title] ? `0 0 20px var(--accent-blue-33)` : 'none',
                }}
              >
                <h3 className="text-2xl font-serif mb-3 transition-colors duration-1000"
                  style={{ color: activeSections[item.title] ? 'var(--accent-blue)' : 'hsl(var(--foreground))' }}
                >{item.title}</h3>
                <p className="text-base text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>


        {/* Portfolio Section */}
        <div
          className={cn(
            "py-24 transition-all duration-1000 ease-in-out",
          )}
          onClick={() => toggleSection('portfolio')}
        >
           <h2 className="text-4xl font-serif tracking-tight text-center mb-16">
            Our Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {portfolio.map((item) => (
              <div key={item.title} className={cn(!activeSections['portfolio'] && "grayscale")}>
                 <div className="overflow-hidden rounded-lg mb-6 transition-all duration-1000"
                    style={{
                      boxShadow: activeSections['portfolio'] ? `0 0 30px ${item.color}40` : 'none',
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

                <Button variant="link" className="px-0" style={{color: activeSections['portfolio'] ? item.color : 'hsl(var(--primary))'}}>
                  View Case Study <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div
          className={cn(
            "py-24 transition-all duration-1000 ease-in-out",
          )}
          onClick={() => toggleSection('process')}
        >
          <h2 className="text-4xl font-serif tracking-tight text-center mb-16">Our Process</h2>
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="absolute top-1/2 left-0 w-full h-px bg-border -translate-y-1/2 hidden md:block" />
            {processSteps.map((step, index) => (
              <div key={step.title} className={cn("relative flex items-start md:flex-col md:items-center text-left md:text-center", !activeSections['process'] && "grayscale")}>
                <div className="absolute top-0 left-3 md:top-1/2 md:left-0 md:-translate-y-1/2 w-px md:w-full h-full md:h-px bg-border md:hidden" />
                <div 
                  className="flex-shrink-0 w-6 h-6 rounded-full bg-background border-2 flex items-center justify-center mr-6 md:mr-0 md:mb-6 z-10 transition-colors duration-1000"
                  style={{borderColor: activeSections['process'] ? 'var(--accent-pink)' : 'hsl(var(--border))'}}
                >
                   <div 
                    className="w-2 h-2 rounded-full transition-colors duration-1000"
                    style={{backgroundColor: activeSections['process'] ? 'var(--accent-pink)' : 'hsl(var(--border))'}}
                   />
                </div>
                <div>
                  <h3 className="text-xl font-serif mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div
          className={cn(
            "py-24 transition-all duration-1000 ease-in-out",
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
                className={cn("bg-card p-8 text-center border border-border/20 rounded-lg transition-all duration-1000", !activeSections['services'] && "grayscale")}
                style={{ 
                  borderColor: activeSections['services'] ? service.color : 'hsl(var(--border))',
                  boxShadow: activeSections['services'] ? `0 0 20px ${service.color}33` : 'none',
                }}
              >
                <h3 className="text-2xl font-serif mb-3 transition-colors duration-1000"
                 style={{ 
                    color: activeSections['services'] ? service.color : 'hsl(var(--foreground))',
                  }}
                >{service.title}</h3>
                <p className="text-base text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
