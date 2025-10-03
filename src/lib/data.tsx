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
    description: 'Atraímos as pessoas certas para o seu negócio, sem desperdiçar um centavo. É sobre mira a laser, não sobre tiro de canhão.',
    objective: 'Gerar leads e vendas com anúncios no Google, Meta e onde mais seu público estiver.'
  },
  {
    id: 'copy',
    name: 'Copywriting',
    description: 'Transformamos palavras em ação. Criamos textos que não só informam, mas que conectam e convencem de verdade.',
    objective: 'Aumentar conversões com uma comunicação que fala a língua do seu cliente.'
  },
  {
    id: 'video',
    name: 'Vídeo Marketing',
    description: 'Contamos sua história em segundos. Produzimos vídeos que capturam a atenção, engajam e deixam uma marca.',
    objective: 'Fortalecer a marca e explicar ideias complexas de um jeito que todo mundo entende (e adora).'
  },
  {
    id: 'seo',
    name: 'SEO',
    description: 'Colocamos seu site no mapa do Google. Otimizamos para que você seja encontrado por quem realmente importa, organicamente.',
    objective: 'Construir autoridade e um fluxo de clientes que não depende de anúncios.'
  },
  {
    id: 'branding',
    name: 'Branding',
    description: 'Mais que um logo bonito. Construímos uma identidade que tem personalidade, se destaca e cria fãs, não só clientes.',
    objective: 'Definir o DNA da sua marca para que ela seja inesquecível e consistente em todos os lugares.'
  },
  {
    id: 'social',
    name: 'Social Media',
    description: 'Criamos e nutrimos comunidades. Gerenciamos suas redes sociais para que elas sejam um ponto de encontro, não só uma vitrine.',
    objective: 'Aumentar o alcance, criar conversas reais e transformar seguidores em defensores da marca.'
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
        title: 'Lançamento da "Nomo"',
        client: 'Fintech de Crédito Pessoal',
        challenge: 'A Nomo precisava furar a bolha dos bancos tradicionais, parecendo confiável e moderna ao mesmo tempo para um público desconfiado.',
        solution: 'Criamos uma identidade visual que misturava segurança e leveza. Depois, uma campanha de tráfego ultra-segmentada para "endividados buscando uma luz", com textos que falavam diretamente sobre suas dores.',
        result: 'Conquistamos 10.000 clientes nos primeiros 3 meses, com um Custo de Aquisição 40% menor que a meta mais otimista.',
        services: [getService('branding'), getService('traffic'), getService('copy')],
        image: images['portfolio-1'],
        reasoning: 'O maior aprendizado foi: confiança não se compra, se conquista com empatia. A combinação de uma marca sólida com uma mensagem direta e segmentada foi a chave para um lançamento bem-sucedido num mercado saturado.'
    },
    {
        id: 'proj-2',
        title: 'Reposionamento da "Folha Verde"',
        client: 'E-commerce de Moda Sustentável',
        challenge: 'A "Folha Verde" vendia roupas, mas queria vender um propósito. O desafio era educar o público sobre sustentabilidade sem parecer "eco-chato".',
        solution: 'Deixamos de falar de tecido e começamos a contar a história por trás de cada peça. Uma estratégia de SEO focada em "como ter um guarda-roupa consciente" nos tornou a principal fonte sobre o assunto.',
        result: 'Aumento de 150% no tráfego orgânico e, o mais importante, 80% de crescimento nas vendas com clientes que voltaram a comprar.',
        services: [getService('seo'), getService('copy'), getService('social')],
        image: images['portfolio-2'],
        reasoning: 'Entendemos que conteúdo que educa vende mais a longo prazo. Conectar o SEO a uma estratégia de comunidade nas redes sociais criou um ciclo virtuoso: as pessoas vinham pelo Google e ficavam pela conversa.'
    },
    {
        id: 'proj-3',
        title: 'Expansão do "FlowTask"',
        client: 'SaaS B2B de Produtividade',
        challenge: 'O software era incrível, mas a demo era complexa e assustava os gestores. Precisávamos provar o valor antes mesmo da primeira reunião.',
        solution: 'Produzimos vídeos de "antes e depois" com clientes reais, mostrando o caos se transformando em organização. Usamos esses vídeos em campanhas de copywriting no LinkedIn, mirando em "gerentes sobrecarregados".',
        result: 'O custo por lead caiu pela metade. A taxa de agendamento de demos qualificadas aumentou em 30%, porque os leads já chegavam convencidos.',
        services: [getService('video'), getService('copy'), getService('traffic')],
        image: images['portfolio-3'],
        reasoning: 'Um bom vídeo de caso de uso vale mais que mil palavras. Ao invés de explicar o "como", mostramos o "resultado". Isso simplificou a jornada de compra e otimizou todo o funil de vendas.'
    },
    {
        id: 'proj-4',
        title: 'Criação de Comunidade "Aura"',
        client: 'Marca de Cosméticos Naturais',
        challenge: 'A "Aura" tinha produtos ótimos, mas um feed sem vida. O desafio era criar uma comunidade fiel, não apenas vender cremes.',
        solution: 'Focamos 100% em conteúdo gerado pelo usuário e vídeos de bastidores. Lançamos a campanha #MeuMomentoAura e transformamos clientes em criadores de conteúdo.',
        result: 'Crescimento de 300% no engajamento (comentários e salvamentos) e uma comunidade que defende a marca organicamente.',
        services: [getService('social'), getService('video'), getService('branding')],
        image: images['portfolio-4'],
        reasoning: 'As pessoas confiam em pessoas, não em marcas. Ao dar voz aos clientes e mostrar a humanidade por trás da empresa, criamos uma conexão emocional que nenhuma campanha paga conseguiria replicar na mesma intensidade.'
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
