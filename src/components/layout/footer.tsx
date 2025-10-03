import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Logo } from '../logo';
import { Gem, Mail, Phone, Pin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-secondary text-secondary-foreground w-full py-12 md:py-24">
      <div className="container mx-auto grid grid-cols-1 gap-12 px-4 md:grid-cols-2 md:px-6">
        <div className="flex flex-col justify-between space-y-8">
            <div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Vamos transformar seu negócio?</h2>
                <p className="mt-4 max-w-md text-muted-foreground">
                    Preencha o formulário e nossa equipe entrará em contato para agendar uma conversa estratégica.
                </p>
            </div>
            <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                    <Pin className="h-5 w-5 text-primary" />
                    <span>Avenida Digital, 123, São Paulo, SP</span>
                </div>
                <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <a href="mailto:contato@synergyflow.com" className="hover:text-primary">contato@synergyflow.com</a>
                </div>
                <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <a href="tel:+5511999998888" className="hover:text-primary">+55 (11) 99999-8888</a>
                </div>
            </div>
        </div>
        <div className="space-y-4">
          <form className="space-y-4">
            <Input type="text" placeholder="Seu nome" className="w-full" />
            <Input type="email" placeholder="Seu melhor e-mail" className="w-full" />
            <Textarea placeholder="Conte-nos sobre seu desafio" className="w-full min-h-[120px]" />
            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Enviar Briefing</Button>
          </form>
        </div>
      </div>
      <div className="container mx-auto mt-12 border-t border-border pt-8 px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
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
