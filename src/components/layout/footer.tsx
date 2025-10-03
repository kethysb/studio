import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Logo } from '../logo';
import { ArrowRight, Mail, Phone, Pin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-secondary text-secondary-foreground w-full py-16 md:py-24">
      <div className="container mx-auto grid grid-cols-1 gap-12 px-4 md:grid-cols-2 md:px-6">
        <div className="flex flex-col justify-between space-y-8">
            <div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Pronto para contar sua história?</h2>
                <p className="mt-4 max-w-md text-muted-foreground">
                    Chega de papo furado. Preencha o formulário e vamos direto ao ponto: como podemos ajudar seu negócio a crescer de verdade.
                </p>
            </div>
            <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                    <Pin className="h-5 w-5 text-primary" />
                    <span>Nosso QG: Avenida Digital, 123, São Paulo, SP</span>
                </div>
                <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <a href="mailto:contato@synergyflow.com" className="hover:text-primary">oi@synergyflow.com</a>
                </div>
                <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <a href="tel:+5511999998888" className="hover:text-primary">+55 (11) 99999-8888</a>
                </div>
            </div>
        </div>
        <div className="space-y-4">
          <form className="space-y-4 rounded-lg bg-card p-6 shadow-lg">
            <Input type="text" placeholder="Seu nome" className="w-full bg-background" />
            <Input type="email" placeholder="Seu melhor e-mail" className="w-full bg-background" />
            <Textarea placeholder="Qual é o seu maior desafio hoje?" className="w-full min-h-[120px] bg-background" />
            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                Começar a conversa <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
      <div className="container mx-auto mt-16 border-t border-border pt-8 px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo />
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} SynergyFlow. Criatividade e cafeína. Todos os direitos reservados.</p>
        <div className="flex gap-4">
          <Link href="#" className="text-xs hover:underline underline-offset-4">Termos de Serviço</Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">Política de Privacidade</Link>
        </div>
      </div>
    </footer>
  );
}
