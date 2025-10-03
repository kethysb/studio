import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const images = PlaceHolderImages.reduce((acc, img) => {
  acc[img.id] = img;
  return acc;
}, {} as Record<string, ImagePlaceholder>);

export interface Service {
  id: string;
  name: string;
  icon: (props: React.ComponentProps<'svg'>) => JSX.Element;
  description: string;
  objective: string;
  image: ImagePlaceholder;
}

export interface Project {
  id: string;
  title: string;
  challenge: string;
  solution: string;
  result: string;
  services: Service[];
  image: ImagePlaceholder;
  reasoning: string;
}

export interface Journey {
    id: string;
    title: string;
    description: string;
    steps: {
        service: Service;
        description: string;
    }[];
    project: Project;
}

const servicesData: Omit<Service, 'icon' | 'image'>[] = [
  {
    id: 'traffic',
    name: 'Tráfego Pago',
    description: 'Atraia visitantes qualificados para seu site através de campanhas de publicidade online otimizadas.',
    objective: 'Gerar leads e vendas imediatas com anúncios no Google, Facebook, Instagram e mais.'
  },
  {
    id: 'copy',
    name: 'Copywriting',
    description: 'Crie textos persuasivos que conectam com seu público e os levam à ação.',
    objective: 'Aumentar taxas de conversão em sites, e-mails e anúncios com uma comunicação eficaz.'
  },
  {
    id: 'video',
    name: 'Vídeo Marketing',
    description: 'Produza conteúdo em vídeo que engaja, informa e converte sua audiência.',
    objective: 'Fortalecer a marca e comunicar mensagens complexas de forma clara e envolvente.'
  },
  {
    id: 'seo',
    name: 'SEO',
    description: 'Otimize seu site para aparecer nas primeiras posições do Google e atrair tráfego orgânico.',
    objective: 'Construir autoridade online e gerar um fluxo constante de clientes sem depender de anúncios.'
  },
  {
    id: 'branding',
    name: 'Branding',
    description: 'Construa uma identidade de marca forte que se destaca no mercado e cria uma conexão emocional com o público.',
    objective: 'Definir o posicionamento, a voz e a identidade visual da sua empresa para garantir consistência e reconhecimento.'
  },
  {
    id: 'social',
    name: 'Social Media',
    description: 'Gerencie suas redes sociais de forma estratégica para construir uma comunidade engajada e fiel.',
    objective: 'Aumentar o alcance da marca, interagir com o público e direcionar tráfego para suas plataformas.'
  },
];

const LucideIcon = (name: string) => (props: React.ComponentProps<'svg'>) => {
  // A simple way to represent icons for this mock data.
  // In a real app, you'd import from lucide-react.
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <title>{name}</title>
      <path d="M12 2 L2 7 L12 12 L22 7 Z M2 17 L12 22 L22 17 M2 12 L12 17 L22 12" />
    </svg>
  );
};

export const services: Service[] = servicesData.map(s => ({
  ...s,
  icon: LucideIcon(s.name),
  image: images[`service-${s.id}`],
}));

const getService = (id: string) => services.find(s => s.id === id)!;

export const projects: Project[] = [
    {
        id: 'proj-1',
        title: 'Lançamento de Fintech',
        challenge: 'Uma nova fintech precisava entrar em um mercado competitivo e construir confiança rapidamente.',
        solution: 'Desenvolvemos uma estratégia de branding robusta e uma campanha de tráfego pago focada em nichos específicos.',
        result: 'Aquisição de 10.000 usuários nos primeiros 3 meses.',
        services: [getService('branding'), getService('traffic'), getService('copy')],
        image: images['portfolio-1'],
        reasoning: 'O sucesso se baseou na criação de uma marca que comunicava segurança e inovação. O copywriting focou em desmistificar o mercado financeiro, enquanto o tráfego pago nos permitiu testar e escalar rapidamente os canais de maior performance. Cada serviço foi essencial para construir uma base sólida e gerar resultados imediatos.'
    },
    {
        id: 'proj-2',
        title: 'E-commerce de Moda Sustentável',
        challenge: 'Aumentar a visibilidade orgânica e educar o público sobre o valor da moda sustentável.',
        solution: 'Implementamos uma estratégia de SEO de conteúdo, criando artigos de blog e guias que posicionaram a marca como autoridade no assunto.',
        result: 'Aumento de 150% no tráfego orgânico e crescimento de 80% nas vendas em 12 meses.',
        services: [getService('seo'), getService('copy'), getService('social')],
        image: images['portfolio-2'],
        reasoning: 'Focamos em SEO não apenas para vender, mas para educar. O conteúdo gerado respondeu às principais dúvidas do público, atraindo tráfego qualificado. As redes sociais amplificaram essa mensagem, criando uma comunidade engajada em torno da marca e seus valores. A conexão entre SEO e social foi a chave para o crescimento sustentável.'
    },
    {
        id: 'proj-3',
        title: 'SaaS B2B de Produtividade',
        challenge: 'Gerar leads qualificados e demonstrar o valor de um software complexo para gestores de grandes empresas.',
        solution: 'Criamos uma série de vídeos de estudo de caso e campanhas de copywriting direcionadas no LinkedIn.',
        result: 'Redução de 50% no Custo por Lead e aumento de 30% na taxa de conversão para demonstrações.',
        services: [getService('video'), getService('copy'), getService('traffic')],
        image: images['portfolio-3'],
        reasoning: 'Vídeos foram a ferramenta ideal para mostrar o software em ação e provar seu valor com depoimentos reais. O copywriting preciso no LinkedIn Ads nos permitiu segmentar os tomadores de decisão certos. A combinação transformou um produto complexo em uma solução clara e desejável, otimizando o funil de vendas.'
    },
    {
        id: 'proj-4',
        title: 'Marca de Cosméticos Naturais',
        challenge: 'Construir uma comunidade online e aumentar o engajamento nas redes sociais.',
        solution: 'Desenvolvemos uma estratégia de conteúdo focada em vídeos curtos (Reels/TikTok) e parcerias com microinfluenciadores.',
        result: 'Crescimento de 300% no número de seguidores e taxa de engajamento 2x maior que a média do setor.',
        services: [getService('social'), getService('video'), getService('branding')],
        image: images['portfolio-4'],
        reasoning: 'A estratégia foi humanizar a marca. Vídeos autênticos mostraram os bastidores e os benefícios dos produtos de forma genuína. O branding consistente garantiu que a mensagem fosse clara em todos os pontos de contato. Não se tratava apenas de vender, mas de criar um movimento em torno do cuidado natural.'
    }
];

export const journeys: Journey[] = [
    {
        id: 'journey-1',
        title: 'Jornada de Lançamento de Produto',
        description: 'Do conceito à conversão, esta jornada integrada garante que seu novo produto chegue ao mercado com máximo impacto e tração imediata.',
        steps: [
            { service: getService('branding'), description: 'Construção da identidade e posicionamento da marca.' },
            { service: getService('copy'), description: 'Criação da narrativa de vendas e mensagens-chave.' },
            { service: getService('video'), description: 'Produção de vídeos de lançamento para gerar expectativa.' },
            { service: getService('traffic'), description: 'Campanhas de pré-lançamento e lançamento para gerar leads e vendas.' },
        ],
        project: projects.find(p => p.id === 'proj-1')!,
    },
    {
        id: 'journey-2',
        title: 'Jornada de Autoridade Digital',
        description: 'Transforme sua marca em uma referência no seu setor, atraindo clientes de forma orgânica e consistente a longo prazo.',
        steps: [
            { service: getService('seo'), description: 'Otimização do site e pesquisa de palavras-chave estratégicas.' },
            { service: getService('copy'), description: 'Criação de conteúdo de valor (blog, guias) que resolve os problemas do seu público.' },
            { service: getService('social'), description: 'Distribuição do conteúdo e construção de uma comunidade engajada.' },
        ],
        project: projects.find(p => p.id === 'proj-2')!,
    }
];
