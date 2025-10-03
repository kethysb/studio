'use client';

import { useState } from 'react';
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, BrainCircuit, Handshake, Target, TrendingUp, VenetianMask } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"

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
  {
    title: "Project Delta",
    description: "Launched a new line of luxury skincare products, achieving market leadership in 6 months.",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc93c9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwY29zbWV0aWNzfGVufDB8fHx8fDE3NTk1NTY2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "luxury skincare",
    color: 'var(--accent-orange)'
  },
  {
    title: "Project Epsilon",
    description: "Developed a content strategy that tripled organic traffic for a B2B SaaS company.",
    image: "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxjb2Rpbmd8ZW58MHx8fHwxNzU5NTU3MDM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "data strategy",
    color: 'var(--accent-pink)'
  },
  {
    title: "Project Zeta",
    description: "Crafted a new brand voice and narrative for a historic publishing house, engaging a new generation of readers.",
    image: "https://images.unsplash.com/photo-1588282322673-c31965a75c3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxib29rc3xlbnwwfHx8fDE3NTk0ODQxMDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "elegant writing",
    color: 'var(--accent-blue)'
  }
];

const differentiators = [
  { icon: BrainCircuit, title: "Neuroscience", description: "We apply principles of cognitive science to create truly persuasive and memorable brand experiences." },
  { icon: Target, title: "Tangible Results", description: "We are obsessed with performance, tracking every metric to ensure our work delivers real business value." },
  { icon: Handshake, title: "Client Focus", description: "We build deep partnerships, embedding ourselves in your team to understand your real needs and challenges." },
  { icon: TrendingUp, title: "Advanced Technology", description: "Leveraging cutting-edge tech and AI to uncover insights and optimize every facet of our campaigns." },
  { icon: VenetianMask, title: "Radical Transparency", description: "You see what we see. We provide complete access to our process, data, and results at all times." },
  { icon: BrainCircuit, title: "Integrated Solutions", description: "Our strategies are holistic, combining various services to create a cohesive and powerful impact." },
];

const servicesByCat = {
  design: [
    {
      title: "Identidade Visual e Branding",
      description: "Criação de logotipo, paleta de cores, tipografia, mascotes e slogans. Desenvolvimento de manual de marca.",
      color: 'var(--accent-orange)'
    },
    {
      title: "Impressos e Materiais Promocionais",
      description: "Design de cartões de visita, panfletos, flyers, folders, catálogos, banners, cartazes e brindes.",
      color: 'var(--accent-pink)'
    },
    {
      title: "Digital e Web",
      description: "Layouts para redes sociais, sites, blogs, landing pages, e-mails e interfaces de apps (UI/UX).",
      color: 'var(--accent-blue)'
    },
    {
      title: "Embalagens e Produtos",
      description: "Design de embalagens para diversos segmentos como alimentos, cosméticos, etc. Criação de etiquetas e rótulos.",
      color: 'var(--accent-pink)'
    },
    {
      title: "Sinalização e Comunicação Ambiental",
      description: "Design de placas, totens e sinalização interna/externa para espaços físicos, eventos e lojas.",
      color: 'var(--accent-pink)'
    },
  ],
  content: [
     {
      title: "Editorial e Conteúdo Visual",
      description: "Diagramação de livros, revistas, jornais e relatórios. Organização de conteúdo visual.",
      color: 'var(--accent-orange)'
    },
    {
      title: "Ilustração e Tratamento de Imagem",
      description: "Ilustrações exclusivas e edição de imagens para fins publicitários ou institucionais.",
      color: 'var(--accent-blue)'
    },
    {
      title: "Apresentações e Infográficos",
      description: "Criação de apresentações corporativas e infográficos para comunicar dados complexos de forma acessível.",
      color: 'var(--accent-orange)'
    },
    {
      title: "Produção e Pós-produção Audiovisual",
      description: "Edição, montagem e finalização de vídeos comerciais, depoimentos, programas e filmes.",
      color: 'var(--accent-blue)'
    },
    {
      title: "Roteirização e Storytelling",
      description: "Criação de roteiros para vídeos, redes sociais, filmes, documentários, etc. Estruturação do argumento e desenvolvimento de diálogos.",
      color: 'var(--accent-orange)'
    },
  ],
  strategy: [
    {
      title: "SEO, Conteúdo e Otimização Digital",
      description: "Pesquisa de palavras-chave, otimização de textos, UX, link building e monitoramento de métricas.",
      color: 'var(--accent-pink)'
    },
    {
      title: "Gestão de Tráfego Pago",
      description: "Planejamento e configuração de campanhas (Google Ads, Facebook Ads, etc.), monitoramento de ROI e elaboração de relatórios.",
      color: 'var(--accent-blue)'
    },
  ]
};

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
    <path d="M14 12c3 0 5.5 1.84 5.5 4v2"/>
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

  return (
    <div className="w-full min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Combined Hero & Portfolio Section */}
        <div
          id="home"
          className="py-24 md:py-32"
          onClick={() => toggleSection('home')}
        >
          <div className={cn("transition-all duration-1000 ease-in-out", !activeSections['home'] && "grayscale")}>
            <div className="text-center mb-24">
              <h1 
                className={cn(
                  "text-6xl md:text-8xl font-serif text-center transition-colors duration-1000"
                  )}
                style={{
                  color: activeSections['home'] ? 'var(--accent-orange)' : 'hsl(var(--foreground))',
                }}
              >
                Aurora Performance
              </h1>
              <p className="text-xl text-center text-muted-foreground">Ideas, Innovation & Performance.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
              {portfolio.map((item, index) => (
                <div key={item.title} className={cn(
                  "flex flex-col",
                  index < 2 ? "md:col-span-3" : "md:col-span-2"
                )}>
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
                    <p className="text-muted-foreground text-sm mt-2">"O processo foi transparente e os resultados superaram nossas expectativas. +300% em leads!"</p>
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
            <h2 className="text-4xl font-serif tracking-tight text-center mb-16">
              Our Services
            </h2>
            <Tabs defaultValue="design" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="design">Design</TabsTrigger>
                <TabsTrigger value="content">Content</TabsTrigger>
                <TabsTrigger value="strategy">Strategy</TabsTrigger>
              </TabsList>
              <TabsContent value="design">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                  {servicesByCat.design.map((service) => (
                    <Dialog key={service.title}>
                      <DialogTrigger asChild>
                        <div 
                          className="bg-card p-8 text-center border border-border/20 rounded-lg transition-all duration-1000 cursor-pointer"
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
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle style={{color: service.color}}>{service.title}</DialogTitle>
                          <DialogDescription>
                            {service.description}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <p className='text-sm text-muted-foreground'>
                            Here we would explain in more detail what this service entails and how it can help the client's business. We can also add more images or examples of past work.
                          </p>
                        </div>
                        <DialogFooter>
                          <Button type="submit">Contact Us</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="content">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                  {servicesByCat.content.map((service) => (
                     <Dialog key={service.title}>
                      <DialogTrigger asChild>
                        <div 
                          className="bg-card p-8 text-center border border-border/20 rounded-lg transition-all duration-1000 cursor-pointer"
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
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle style={{color: service.color}}>{service.title}</DialogTitle>
                          <DialogDescription>
                            {service.description}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                           <p className='text-sm text-muted-foreground'>
                            Here we would explain in more detail what this service entails and how it can help the client's business. We can also add more images or examples of past work.
                          </p>
                        </div>
                        <DialogFooter>
                          <Button type="submit">Contact Us</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    ))}
                  </div>
              </TabsContent>
              <TabsContent value="strategy">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                    {servicesByCat.strategy.map((service) => (
                      <Dialog key={service.title}>
                        <DialogTrigger asChild>
                          <div 
                            className="bg-card p-8 text-center border border-border/20 rounded-lg transition-all duration-1000 cursor-pointer"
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
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                          <DialogHeader>
                            <DialogTitle style={{color: service.color}}>{service.title}</DialogTitle>
                            <DialogDescription>
                              {service.description}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                             <p className='text-sm text-muted-foreground'>
                              Here we would explain in more detail what this service entails and how it can help the client's business. We can also add more images or examples of past work.
                            </p>
                          </div>
                          <DialogFooter>
                            <Button type="submit">Contact Us</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    ))}
                  </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
