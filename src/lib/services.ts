
function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '');
}

const designServices = [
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
].map(service => ({ ...service, slug: slugify(service.title) }));

const contentServices = [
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
].map(service => ({ ...service, slug: slugify(service.title) }));

const strategyServices = [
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
].map(service => ({ ...service, slug: slugify(service.title) }));

export const servicesByCat = {
  design: designServices,
  content: contentServices,
  strategy: strategyServices,
};

export const allServices = [...designServices, ...contentServices, ...strategyServices];
