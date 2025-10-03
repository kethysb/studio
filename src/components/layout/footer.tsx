import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Logo } from '../logo';
import { ArrowRight, Mail, Phone, Pin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-card text-card-foreground w-full py-20 md:py-28 border-t">
      <div className="container mx-auto grid grid-cols-1 gap-12 px-4 md:grid-cols-2 md:px-6">
        <div className="flex flex-col justify-between space-y-8">
            <div>
                <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">Inicie a sua próxima grande história.</h2>
                <p className="mt-4 max-w-md text-muted-foreground">
                    Estamos prontos para ouvir sobre seus desafios e transformá-los em oportunidades de crescimento. Preencha o formulário e vamos começar.
                </p>
            </div>
            <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                    <Pin className="h-5 w-5 text-primary" />
                    <span>Avenida Brigadeiro Faria Lima, 4055, São Paulo, SP</span>
                </div>
                <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <a href="mailto:contato@synergyflow.com" className="hover:text-primary transition-colors">contato@synergyflow.com</a>
                </div>
                <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <a href="tel:+5511999998888" className="hover:text-primary transition-colors">+55 (11) 99999-8888</a>
                </div>
            </div>
        </div>
        <div className="space-y-4">
          <form className="space-y-4 rounded-lg bg-background p-8 border">
            <Input type="text" placeholder="Nome Completo" className="w-full" />
            <Input type="email" placeholder="E-mail corporativo" className="w-full" />
            <Textarea placeholder="Descreva o seu desafio e como podemos ajudar." className="w-full min-h-[120px]" />
            <Button type="submit" className="w-full">
                Enviar Solicitação <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
      <div className="container mx-auto mt-20 border-t border-border pt-8 px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo />
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} SynergyFlow. Todos os direitos reservados.</p>
        <div className="flex gap-4">
          <Link href="#" className="text-xs hover:underline underline-offset-4">Termos de Serviço</Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">Política de Privacidade</Link>
        </div>
      </div>
    </footer>
  );
}
