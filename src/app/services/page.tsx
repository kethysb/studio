'use client';

import { Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { allServices, servicesByCat } from '@/lib/services';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

function ServicesPageContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get('category') || 'design';
  const [hash, setHash] = useState(typeof window !== 'undefined' ? window.location.hash.substring(1) : '');

  useEffect(() => {
    const handleHashChange = () => {
      setHash(window.location.hash.substring(1));
    };

    window.addEventListener('hashchange', handleHashChange);
    // Set initial hash
    if (typeof window !== 'undefined') {
        setHash(window.location.hash.substring(1));
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);
  
  const selectedService = hash ? allServices.find(s => s.slug === hash) : null;

  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-serif">Our Services</h1>
        <p className="text-xl text-muted-foreground mt-4">Integrated solutions for ambitious brands. Select any service to learn more, or build your own custom journey.</p>
      </div>

      {selectedService ? (
        <div className="max-w-4xl mx-auto">
           <Card className="overflow-hidden">
                <div className="relative h-64 w-full">
                     <Image 
                        src="https://picsum.photos/seed/service-hero/1200/400" 
                        alt={selectedService.title}
                        fill
                        className="object-cover"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                     <div className="absolute bottom-0 left-0 p-8">
                        <h2 className="text-4xl font-serif text-white" style={{color: selectedService.color}}>{selectedService.title}</h2>
                     </div>
                </div>
                <CardContent className="p-8">
                    <p className="text-lg text-muted-foreground mb-6">{selectedService.description}</p>
                    <p className="mb-4">
                        Here is a more detailed explanation of what the {selectedService.title} service entails. We can break down the process, showcase specific deliverables, and explain the strategic value it brings to a client's business.
                    </p>
                     <p className="mb-4">
                        For example, a project might involve several phases, from initial research and discovery to final implementation and performance tracking. We believe in a collaborative process, working closely with your team to ensure the final output not only meets but exceeds expectations.
                    </p>

                    <Button className="mt-6" style={{backgroundColor: selectedService.color}}>
                        Get in Touch <ArrowRight className="ml-2" />
                    </Button>
                </CardContent>
           </Card>
        </div>
      ) : (
        <Tabs defaultValue={category} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="design">Design</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="strategy">Strategy</TabsTrigger>
          </TabsList>
          
          {Object.entries(servicesByCat).map(([cat, services]) => (
            <TabsContent value={cat} key={cat}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                {services.map((service) => (
                  <Card 
                    key={service.title} 
                    id={service.slug}
                    className="flex flex-col text-center border-border/20 rounded-lg transition-all duration-300 hover:border-primary/50 hover:shadow-lg"
                  >
                    <CardHeader>
                      <CardTitle className="text-2xl font-serif" style={{color: service.color}}>{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-base text-muted-foreground">{service.description}</p>
                    </CardContent>
                    <div className="p-6 pt-0 mt-auto">
                        <Link href={`/services?category=${cat}#${service.slug}`} passHref>
                            <Button variant="link" style={{color: service.color}}>
                                Learn More <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  );
}


export default function ServicesPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ServicesPageContent />
        </Suspense>
    )
}
