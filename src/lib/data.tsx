import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';
import { Target, PenTool, Video, Zap, Palette, Share2 } from 'lucide-react';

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
  client: string;
  challenge: string;
  solution: string;
  result: string;
  services: Service[];
  image: ImagePlaceholder;
  reasoning: string;
  size: 'w-full' | 'w-2/3' | 'w-1/3';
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
    name: 'Mídia Paga',
    description: 'Criamos e gerenciamos campanhas de alta performance, otimizando seu investimento para alcançar o público certo e maximizar o ROI.',
    objective: 'Gerar leads qualificados e vendas através de anúncios estratégicos no Google, Meta e outras plataformas relevantes.'
  },
  {
    id: 'copy',
    name: 'Copywriting Estratégico',
    description: 'Desenvolvemos narrativas persuasivas que convertem. Nossos textos são criados para conectar, engajar e levar o seu cliente à ação.',
    objective: 'Aumentar as taxas de conversão com uma comunicação que ressoa diretamente com as dores e desejos do seu público.'
  },
  {
    id: 'video',
    name: 'Produção de Vídeo',
    description: 'Produzimos vídeos de alta qualidade que contam a sua história, fortalecem sua marca e capturam a atenção em um mundo digital saturado.',
    objective: 'Aumentar o engajamento e comunicar mensagens complexas de forma clara e impactante.'
  },
  {
    id: 'seo',
    name: 'SEO & Conteúdo',
    description: 'Posicionamos sua marca no topo dos resultados de busca, construindo autoridade e atraindo tráfego orgânico qualificado de forma sustentável.',
    objective: 'Conquistar as primeiras posições no Google para termos estratégicos e gerar um fluxo constante de clientes.'
  },
  {
    id: 'branding',
    name: 'Branding & Identidade',
    description: 'Construímos marcas memoráveis. Da identidade visual ao tom de voz, criamos um universo de marca coeso que gera reconhecimento e lealdade.',
    objective: 'Desenvolver uma identidade de marca forte e consistente que se destaque no mercado e crie uma conexão duradoura com o público.'
  },
  {
    id: 'social',
    name: 'Gestão de Redes Sociais',
    description: 'Criamos e gerenciamos comunidades ativas em torno da sua marca, transformando seguidores em defensores e promotores.',
    objective: 'Expandir o alcance, fomentar o engajamento e construir relacionamentos sólidos com seu público nas redes sociais.'
  },
];

const serviceIcons: Record<string, (props: React.ComponentProps<'svg'>) => JSX.Element> = {
  traffic: Zap,
  copy: PenTool,
  video: Video,
  seo: Target,
  branding: Palette,
  social: Share2,
};

export const services: Service[] = servicesData.map(s => ({
  ...s,
  icon: serviceIcons[s.id],
  image: images[`service-${s.id}`],
}));

const getService = (id: string) => services.find(s => s.id === id)!;

export const projects: Project[] = [
    {
        id: 'proj-1',
        title: 'Lançamento Global da "Nomo"',
        client: 'Fintech de Investimentos',
        challenge: 'A Nomo precisava entrar em um mercado competitivo, estabelecendo credibilidade e atraindo um público de investidores exigentes e céticos.',
        solution: 'Desenvolvemos uma identidade de marca sofisticada e minimalista. A estratégia de conteúdo se baseou em relatórios de mercado e análises profundas, posicionando a Nomo como uma autoridade. As campanhas de mídia paga foram microsegmentadas para perfis de alta renda.',
        result: 'Aquisição de 5.000 clientes premium nos primeiros seis meses, com um ticket médio 30% acima do esperado e um Custo de Aquisição (CAC) 20% abaixo da média do setor.',
        services: [getService('branding'), getService('seo'), getService('traffic')],
        image: images['portfolio-1'],
        reasoning: 'O principal aprendizado foi que, para um público sofisticado, a autoridade do conteúdo precede a conversão. Ao investir pesado em inteligência de mercado e branding, construímos uma base de confiança sólida que tornou a mídia paga mais eficiente.',
        size: 'w-2/3',
    },
    {
        id: 'proj-2',
        title: 'Reposionamento da "Aethel"',
        client: 'Marca de Alta-Costura',
        challenge: 'A Aethel era vista como uma marca tradicional. O desafio era rejuvenescer sua imagem para atrair a nova geração de consumidores de luxo, sem alienar a base de clientes fiéis.',
        solution: 'Fizemos uma imersão na Geração Z e criamos uma série de fashion films para o Instagram e TikTok, com uma estética moderna e trilha sonora de artistas em ascensão. O copywriting adotou um tom mais ousado e poético, e colaboramos com influenciadores digitais de nicho.',
        result: 'Aumento de 300% no engajamento nas redes sociais entre o público de 18-25 anos, e um crescimento de 40% nas vendas online, provando que a nova audiência tinha poder de compra.',
        services: [getService('social'), getService('video'), getService('copy')],
        image: images['portfolio-2'],
        reasoning: 'Entendemos que a nova geração de luxo busca autenticidade e narrativa, não apenas o logotipo. Ao dar à marca uma voz culturalmente relevante e visualmente impactante, criamos desejo e tornamos a Aethel um objeto de conversa.',
        size: 'w-1/3',
    },
    {
        id: 'proj-3',
        title: 'Expansão B2B da "Quantum"',
        client: 'SaaS de Análise de Dados',
        challenge: 'O software era poderoso, mas sua complexidade dificultava a venda para C-levels. Precisávamos simplificar a mensagem de valor e gerar leads qualificados.',
        solution: 'Criamos uma série de webinars e whitepapers focados nos resultados de negócio, não nas funcionalidades técnicas. A campanha de mídia no LinkedIn foi direcionada a decisores com estudos de caso em vídeo, mostrando o ROI de forma clara e sucinta.',
        result: 'Redução de 50% no ciclo de vendas. Aumento de 60% na geração de MQLs (Marketing Qualified Leads), com os vendedores reportando que os leads chegavam muito mais educados sobre a solução.',
        services: [getService('seo'), getService('copy'), getService('video')],
        image: images['portfolio-3'],
        reasoning: 'No B2B, a educação é a melhor forma de venda. Ao traduzir a complexidade técnica em valor de negócio tangível, aceleramos a jornada de compra e qualificamos melhor os leads, otimizando o tempo da equipe de vendas.',
        size: 'w-1/3',
    },
    {
        id: 'proj-4',
        title: 'Criação da Comunidade "Elara"',
        client: 'Marca de Skincare de Luxo',
        challenge: 'A Elara tinha produtos premium, mas carecia de uma comunidade engajada. O objetivo era criar um ecossistema exclusivo que gerasse lealdade e conteúdo autêntico.',
        solution: 'Lançamos um programa de embaixadores com microinfluenciadores e clientes fiéis. A estratégia de conteúdo se concentrou em rituais de autocuidado, com vídeos ASMR e tutoriais sofisticados, criando uma atmosfera de clube exclusivo.',
        result: 'Crescimento de 400% no conteúdo gerado pelo usuário (UGC) com a hashtag da marca. A taxa de recompra entre os membros da comunidade foi 2.5x maior que a de clientes normais.',
        services: [getService('social'), getService('video'), getService('branding')],
        image: images['portfolio-4'],
        reasoning: 'O luxo moderno é sobre pertencimento. Ao criar um espaço onde os clientes se sentem vistos e valorizados, transformamos a compra de um produto em uma assinatura de um estilo de vida, gerando uma lealdade que transcende o preço.',
        size: 'w-2/3',
    }
];

export const journeys: Journey[] = [
    {
        id: 'journey-1',
        title: 'Jornada de Lançamento e Tração',
        description: 'Uma abordagem completa para lançar sua marca ou produto no mercado, garantindo impacto imediato e aquisição de clientes desde o primeiro dia.',
        steps: [
            { service: getService('branding'), description: 'Construção de uma identidade de marca sólida e posicionamento estratégico.' },
            { service: getService('copy'), description: 'Desenvolvimento de uma narrativa de vendas poderosa e mensagens-chave.' },
            { service: getService('traffic'), description: 'Campanhas de pré-lançamento e lançamento para gerar leads e vendas iniciais.' },
        ],
        project: projects.find(p => p.id === 'proj-1')!,
    },
    {
        id: 'journey-2',
        title: 'Jornada de Liderança de Mercado',
        description: 'Estratégia desenhada para transformar sua marca em uma autoridade no setor, atraindo clientes de forma orgânica e sustentável a longo prazo.',
        steps: [
            { service: getService('seo'), description: 'Otimização para os motores de busca e pesquisa de palavras-chave de alto valor.' },
            { service: getService('copy'), description: 'Criação de conteúdo de valor (blog, whitepapers) que resolve problemas reais do seu público.' },
            { service: getService('social'), description: 'Distribuição estratégica de conteúdo e construção de uma comunidade engajada.' },
        ],
        project: projects.find(p => p.id === 'proj-2')!,
    }
];
