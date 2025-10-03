'use client';

import { useState } from 'react';
import Image from "next/image";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowDown, ArrowRight, BrainCircuit, Handshake, Target, TrendingUp, VenetianMask } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { servicesByCat } from '@/lib/services';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';


const portfolio = [
  {
    title: "Project Alpha",
    description: "A complete brand overhaul for a leading tech startup, resulting in a 200% increase in market recognition. Behind the Scenes: The biggest challenge was redefining a decade-old brand without alienating its loyal user base. We navigated this through a series of deep-dive workshops.",
    image: "https://images.unsplash.com/photo-1556742044-53c835a6878b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwYXBwJTIwdXNlcnxlbnwwfHx8fDE3NTk1NTYzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "investment app",
    color: 'var(--accent-orange)'
  },
  {
    title: "Project Beta",
    description: "A viral digital marketing campaign for a global fashion brand, reaching over 50 million unique users. Behind the Scenes: We had to produce content across three continents on a tight deadline. It was a logistical puzzle that our team solved with incredible grace and precision.",
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGZhc2hpb258ZW58MHx8fHwxNzU5NTU2NDI3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "haute couture",
    color: 'var(--accent-pink)'
  },
  {
    title: "Project Gamma",
    description: "An award-winning website redesign for an e-commerce platform, boosting conversions by 40%. From Before to After: We transformed a cluttered, confusing interface into a clean, intuitive shopping experience that felt like a luxury boutique.",
    image: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBhdCUyMGRhc2h8ZW58MHx8fHwxNzU5NTU2OTMxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "data analysis",
    color: 'var(--accent-blue)'
  },
  {
    title: "Project Delta",
    description: "Launched a new line of luxury skincare products, achieving market leadership in 6 months. Behind the Scenes: The key was crafting a narrative around natural ingredients that felt both scientific and soulful, a balance we found through dozens of story iterations.",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc93c9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwY29zbWV0aWNzfGVufDB8fHx8fDE3NTk1NTY2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "luxury skincare",
    color: 'var(--accent-orange)'
  },
  {
    title: "Project Epsilon",
    description: "Developed a content strategy that tripled organic traffic for a B2B SaaS company. Behind the Scenes: The client's technical jargon was dense. Our breakthrough came from creating an internal 'translator's guide' to turn complex features into compelling stories.",
    image: "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxjb2Rpbmd8ZW58MHx8fHwxNzU5NTU3MDM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "data strategy",
    color: 'var(--accent-pink)'
  },
  {
    title: "Project Zeta",
    description: "Crafted a new brand voice for a historic publishing house, engaging a new generation of readers. Behind the Scenes: We spent a week in their archives, reading old letters to capture the founder's original spirit before modernizing it for a digital audience.",
    image: "https://images.unsplash.com/photo-1588282322673-c31965a75c3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxib29rc3xlbnwwfHx8fDE3NTk0ODQxMDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "elegant writing",
    color: 'var(--accent-blue)'
  }
];

const differentiators = [
  { icon: BrainCircuit, title: "Neuroscience-Driven", description: "We don't just create beautiful designs; we apply principles of cognitive science to craft experiences that are genuinely persuasive and unforgettable." },
  { icon: Target, title: "Obsessed with Results", description: "We are relentlessly focused on performance. We track every metric to ensure our creative work delivers tangible business value and a clear return on your investment." },
  { icon: Handshake, title: "True Partnership", description: "We go beyond being a vendor to become a core part of your team. We build deep partnerships to understand your real needs and solve your actual challenges." },
  { icon: TrendingUp, title: "Intelligent Technology", description: "We leverage cutting-edge AI and advanced analytics to uncover hidden insights and optimize every facet of our campaigns for maximum impact." },
  { icon: VenetianMask, title: "Radical Transparency", description: "You see what we see. We provide complete, real-time access to our process, our data, and our results. No smoke and mirrors, ever." },
  { icon: BrainCircuit, title: "Holistic Solutions", description: "Our strategies are integrated by design. We combine our diverse services into a single, cohesive plan to create a powerful, unified impact." },
];

const ChallengeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const DiagnosisIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 18.35a.7.7 0 0 1-1.05-.625 8 8 0 0 1 16.003-1.65.7.7 0 0 1-1.05.625l-2.43-1.04a4 4 0 0 0-4.956 0l-2.43 1.04z"/>
    <path d="M10 12c-3 0-5.5 1.84-5.5 4V18"/>
    <path d="M14 12c3 0 5.5 1.84-5.5 4v2"/>
    <path d="M8 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>
    <path d="M16 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>
  </svg>
);

const StrategyIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 20.565c-2.32-.42-4.14-2.24-4.56-4.565A6.002 6.002 0 0 1 12 10a6 6 0 0 1 6 6c0 2.32-.42 4.14-4.565 4.56A6.002 6.002 0 0 1 10 20.565z"/>
    <path d="M10 10.565A6.002 6.002 0 0 1 4 10a6 6 0 0 1 6-6c2.32 0 4.14.42 4.565 4.56A6.002 6.002 0 0 1 10 10.565z"/>
    <path d="M14 10.565A6.002 6.002 0 0 1 20 10a6 6 0 0 1-6 6c-2.32 0-4.14-.42-4.565-4.56A6.002 6.002 0 0 1 14 10.565z"/>
  </svg>
);

const ExecutionIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
    <polyline points="14 2 14 8 20 8"/>
    <path d="m10 14-2 2 2 2"/>
    <path d="m14 18 2-2-2-2"/>
  </svg>
);

const ResultIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  </svg>
);

const ArrowConnector = ({ className }: { className?: string }) => (
  <svg className={cn("absolute z-0 text-border", className)} width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 2 C 50 2, 50 98, 98 98" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
  </svg>
)

export default function Home() {
  const [activeSections, setActiveSections] = useState<Record<string, boolean>>({});

  const toggleSection = (sectionId: string) => {
    setActiveSections(prev => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  const mainPortfolio = portfolio.slice(0, 3);
  const secondaryPortfolio = portfolio.slice(3);


  return (
    <div className="w-full min-h-screen bg-background text-foreground">
      
      {/* Hero Section */}
      <div id="home" className="relative h-screen w-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          poster="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        >
          {/* Provide a real video source here */}
          <source src="https://videos.pexels.com/video-files/3254013/3254013-hd_1920_1080_30fps.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-10"></div>
        <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1 className="text-6xl md:text-8xl font-serif">Aurora Performance</h1>
          <p className="text-xl md:text-2xl mt-4 text-white/80">Onde Inovação vira Resultado.</p>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
            <a href="#portfolio">
                <div className="w-8 h-12 border-2 border-white rounded-full flex justify-center pt-2 animate-bounce">
                    <ArrowDown className="w-4 h-4" />
                </div>
            </a>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Portfolio Section */}
        <div
          id="portfolio"
          className="py-24 md:py-32"
          onClick={() => toggleSection('home')}
        >
          <div className={cn("transition-all duration-1000 ease-in-out", !activeSections['home'] && "grayscale")}>
            <div className="text-center mb-24">
                <h2 className="text-4xl font-serif tracking-tight">Our Work</h2>
                <p className="text-muted-foreground mt-2">Transforming ideas into market-leading results.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {mainPortfolio.slice(0,2).map((item, index) => (
                <div key={item.title} className="flex flex-col">
                   <div className="overflow-hidden rounded-lg mb-6 transition-all duration-1000"
                      style={{
                        boxShadow: activeSections['home'] ? `0 0 30px ${item.color}40` : 'none',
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

                  <Button variant="link" className="px-0 mt-auto" style={{color: activeSections['home'] ? item.color : 'hsl(var(--primary))'}}>
                    View Case Study <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-start-2">
                    {mainPortfolio.slice(2,3).map((item) => (
                        <div key={item.title} className="flex flex-col">
                            <div className="overflow-hidden rounded-lg mb-6 transition-all duration-1000"
                                style={{
                                boxShadow: activeSections['home'] ? `0 0 30px ${item.color}40` : 'none',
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
                            <Button variant="link" className="px-0 mt-auto" style={{color: activeSections['home'] ? item.color : 'hsl(var(--primary))'}}>
                                View Case Study <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    ))}
                </div>
            </div>

            {secondaryPortfolio.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                {secondaryPortfolio.map((item) => (
                    <div key={item.title} className="flex flex-col">
                    <div className="overflow-hidden rounded-lg mb-6 transition-all duration-1000"
                        style={{
                        boxShadow: activeSections['home'] ? `0 0 30px ${item.color}40` : 'none',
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
                    <Button variant="link" className="px-0 mt-auto" style={{color: activeSections['home'] ? item.color : 'hsl(var(--primary))'}}>
                        View Case Study <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    </div>
                ))}
                </div>
            )}
          </div>
        </div>

        {/* Differentiators Section */}
        <div
          id="differentiators"
          className="py-24"
          onClick={() => toggleSection('differentiators')}
        >
          <h2 className="text-4xl font-serif tracking-tight text-center mb-16">Our Differentiators</h2>
          <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-700 ease-in-out", !activeSections['differentiators'] && "grayscale")}>
            {differentiators.map((item) => (
              <div 
                key={item.title} 
                className={cn(
                  "p-8 text-center border border-border/20 rounded-lg transition-all duration-700 ease-in-out cursor-pointer"
                )}
                style={{ 
                  borderColor: activeSections['differentiators'] ? 'var(--accent-blue)' : 'hsl(var(--border))',
                  boxShadow: activeSections['differentiators'] ? `0 0 20px var(--accent-blue-33)` : 'none',
                }}
              >
                <item.icon className="w-10 h-10 mx-auto mb-4 transition-colors duration-1000" 
                  style={{ color: activeSections['differentiators'] ? 'var(--accent-blue)' : 'hsl(var(--foreground))' }}
                />
                <h3 className="text-2xl font-serif mb-3 transition-colors duration-1000"
                  style={{ color: activeSections['differentiators'] ? 'var(--accent-blue)' : 'hsl(var(--foreground))' }}
                >{item.title}</h3>
                <p className="text-base text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div id="process" className="py-24" onClick={() => toggleSection('process')}>
          <div className={cn("transition-all duration-1000 ease-in-out", !activeSections['process'] && "grayscale")}>
            <h2 className="text-4xl font-serif tracking-tight text-center mb-16"
              style={{ color: activeSections['process'] ? 'var(--accent-pink)' : 'hsl(var(--foreground))' }}
            >
              Como Funciona o Processo Aurora Performance
            </h2>
            <div className="relative">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
                
                {/* Step 1: Challenge */}
                <Card className="bg-card/50 border-border/20 text-center relative"
                  style={{borderColor: activeSections['process'] ? 'var(--accent-pink)' : 'hsl(var(--border))'}}
                >
                  <CardContent className="p-6">
                    <ChallengeIcon className="w-12 h-12 mx-auto mb-4" style={{color: activeSections['process'] ? 'var(--accent-pink)' : 'hsl(var(--foreground))'}}/>
                    <h3 className="text-xl font-serif">O Desafio do Cliente</h3>
                    <p className="text-muted-foreground text-sm mt-2">Tudo começa com uma necessidade: aumentar vendas, lançar um produto, ou construir uma marca forte.</p>
                  </CardContent>
                  <ArrowConnector className="top-1/2 -right-[60px] hidden lg:block" />
                </Card>

                {/* Step 2: Diagnosis */}
                <Card className="bg-card/50 border-border/20 text-center relative"
                 style={{borderColor: activeSections['process'] ? 'var(--accent-pink)' : 'hsl(var(--border))'}}
                >
                  <CardContent className="p-6">
                    <DiagnosisIcon className="w-12 h-12 mx-auto mb-4" style={{color: activeSections['process'] ? 'var(--accent-pink)' : 'hsl(var(--foreground))'}}/>
                    <h3 className="text-xl font-serif">Diagnóstico</h3>
                    <p className="text-muted-foreground text-sm mt-2">Analisamos o mercado, o público e a concorrência para entender o cenário completo.</p>
                  </CardContent>
                  <ArrowConnector className="top-1/2 -right-[60px] hidden lg:block" />
                </Card>

                {/* Step 3: Strategy */}
                <Card className="bg-card/50 border-border/20 text-center relative"
                 style={{borderColor: activeSections['process'] ? 'var(--accent-pink)' : 'hsl(var(--border))'}}
                >
                  <CardContent className="p-6">
                    <StrategyIcon className="w-12 h-12 mx-auto mb-4" style={{color: activeSections['process'] ? 'var(--accent-pink)' : 'hsl(var(--foreground))'}}/>
                    <h3 className="text-xl font-serif">Estratégia Personalizada</h3>
                    <p className="text-muted-foreground text-sm mt-2">Criamos uma jornada única, conectando serviços como Branding, Copy e Tráfego para atingir o objetivo.</p>
                  </CardContent>
                   <ArrowConnector className="top-1/2 -right-[60px] hidden lg:block" />
                </Card>
                
                {/* Step 4: Execution */}
                <Card className="bg-card/50 border-border/20 text-center relative"
                 style={{borderColor: activeSections['process'] ? 'var(--accent-pink)' : 'hsl(var(--border))'}}
                >
                  <CardContent className="p-6">
                    <ExecutionIcon className="w-12 h-12 mx-auto mb-4" style={{color: activeSections['process'] ? 'var(--accent-pink)' : 'hsl(var(--foreground))'}}/>
                    <h3 className="text-xl font-serif">Execução Integrada</h3>
                    <p className="text-muted-foreground text-sm mt-2">Nossa equipe executa o plano com excelência, do vídeo à automação, garantindo coesão e impacto.</p>
                  </CardContent>
                  <ArrowConnector className="top-1/2 -right-[60px] hidden lg:block" />
                </Card>

                {/* Step 5: Result */}
                <Card className="bg-card/50 border-border/20 text-center"
                 style={{borderColor: activeSections['process'] ? 'var(--accent-pink)' : 'hsl(var(--border))'}}
                >
                  <CardContent className="p-6">
                    <ResultIcon className="w-12 h-12 mx-auto mb-4" style={{color: activeSections['process'] ? 'var(--accent-pink)' : 'hsl(var(--foreground))'}}/>
                    <h3 className="text-xl font-serif">Resultados e Performance</h3>
                    <div className="flex flex-col items-center gap-2 mt-2">
                        <Avatar>
                            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <p className="text-muted-foreground text-sm">"O processo foi transparente e os resultados superaram nossas expectativas. +300% em leads!"</p>
                        <p className="text-sm font-bold">- CEO, TechCorp</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div
          id="services"
          className="py-24"
          onClick={() => toggleSection('services')}
        >
          <div className={cn("transition-all duration-1000 ease-in-out", !activeSections['services'] && "grayscale")}>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif tracking-tight">Our Services</h2>
              <p className="text-muted-foreground mt-2">Explore our services individually or ask us how they can be combined into a custom journey for your brand.</p>
            </div>
            <Tabs defaultValue="design" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="design">Design</TabsTrigger>
                <TabsTrigger value="content">Content</TabsTrigger>
                <TabsTrigger value="strategy">Strategy</TabsTrigger>
              </TabsList>
              <TabsContent value="design">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                  {servicesByCat.design.map((service) => (
                    <Link href={`/services?category=design#${service.slug}`} key={service.title} passHref>
                      <div 
                        className="bg-card p-8 text-center border border-border/20 rounded-lg transition-all duration-1000 cursor-pointer h-full"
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
                    </Link>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="content">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                  {servicesByCat.content.map((service) => (
                    <Link href={`/services?category=content#${service.slug}`} key={service.title} passHref>
                      <div 
                        className="bg-card p-8 text-center border border-border/20 rounded-lg transition-all duration-1000 cursor-pointer h-full"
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
                     </Link>
                    ))}
                  </div>
              </TabsContent>
              <TabsContent value="strategy">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                    {servicesByCat.strategy.map((service) => (
                     <Link href={`/services?category=strategy#${service.slug}`} key={service.title} passHref>
                        <div 
                          className="bg-card p-8 text-center border border-border/20 rounded-lg transition-all duration-1000 cursor-pointer h-full"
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
                      </Link>
                    ))}
                  </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

         {/* AI-Powered Case Study Categorizer */}
         <div id="ai-categorizer" className="py-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif tracking-tight">Got a Case Study?</h2>
            <p className="text-muted-foreground mt-2">Let our AI suggest the best way to categorize it. A little taste of our strategic thinking.</p>
          </div>
          <Card className="max-w-3xl mx-auto">
            <CardContent className="p-6">
                <div className="flex flex-col gap-4">
                  <p className="text-sm text-muted-foreground">Paste your case study content below and see what our AI suggests.</p>
                  <Link href="/case-study-suggester">
                    <div className="w-full bg-muted/50 p-8 rounded-md border-2 border-dashed border-border text-center hover:border-primary transition-colors cursor-pointer">
                      <p className="text-muted-foreground">Click here to try our AI-powered Case Study Suggester</p>
                    </div>
                  </Link>
                </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}

    