import { Theme, Purchase, AdminStats } from './types';

// Dados dos temas disponíveis
export const THEMES: Theme[] = [
  {
    id: '1',
    title: 'Site de Nicho Especializado',
    description: 'Template completo para sites de conteúdo especializado com foco em monetização através de anúncios, afiliados e produtos digitais.',
    price: 20,
    category: 'Conteúdo',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    features: [
      'Design otimizado para SEO',
      'Sistema de blog integrado',
      'Área para lead magnets',
      'Integração com Google AdSense',
      'Templates para e-books',
      'Sistema de newsletter'
    ],
    monetization: [
      'Google AdSense/Meta Ads',
      'Links de afiliados',
      'Produtos digitais (e-books, cursos)',
      'Consultorias e mentorias'
    ],
    tools: [
      'WordPress',
      'Elementor',
      'Yoast/Rank Math',
      'Google Analytics 4',
      'MailerLite/ConvertKit'
    ]
  },
  {
    id: '2',
    title: 'Marketplace para Freelancers',
    description: 'Plataforma completa para conectar freelancers locais com clientes, incluindo sistema de pagamentos e avaliações.',
    price: 20,
    category: 'Marketplace',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop',
    features: [
      'Perfis de prestadores de serviços',
      'Sistema de busca e filtros',
      'Pagamentos seguros integrados',
      'Sistema de avaliações',
      'Chat entre usuários',
      'Dashboard para freelancers'
    ],
    monetization: [
      'Comissões sobre serviços',
      'Planos de assinatura premium',
      'Tutoriais e cursos pagos',
      'Destaque de perfis'
    ],
    tools: [
      'WordPress + WP Job Manager',
      'Stripe/PayPal',
      'Sistema de automação de email',
      'Plugin de marketplace'
    ]
  },
  {
    id: '3',
    title: 'Plataforma de Cursos Online',
    description: 'Sistema completo para criação e venda de cursos online com área de membros e sistema de mentoria.',
    price: 20,
    category: 'Educação',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop',
    features: [
      'Área de membros protegida',
      'Player de vídeo avançado',
      'Sistema de progresso',
      'Certificados automáticos',
      'Fórum de discussão',
      'Agendamento de mentorias'
    ],
    monetization: [
      'Venda de cursos individuais',
      'Assinaturas mensais/anuais',
      'Coaching 1:1',
      'Webinars premium'
    ],
    tools: [
      'Teachable/Thinkific',
      'WordPress + LearnDash',
      'Zoom para sessões',
      'Stripe para pagamentos'
    ]
  },
  {
    id: '4',
    title: 'E-commerce de Produtos Digitais',
    description: 'Loja online especializada em produtos digitais como templates, gráficos, fotos e música com sistema de licenças.',
    price: 20,
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop',
    features: [
      'Catálogo de produtos digitais',
      'Sistema de licenças',
      'Download automático',
      'Organização por categorias',
      'Sistema de bundles',
      'Galeria de previews'
    ],
    monetization: [
      'Venda direta de produtos',
      'Licenças comerciais',
      'Assinatura de biblioteca',
      'Pacotes promocionais'
    ],
    tools: [
      'Shopify + Digital Downloads',
      'Gumroad',
      'CDN (Cloudflare)',
      'Sistema de gestão de ativos'
    ]
  }
];

// Simulação de dados de compras (em produção viria do banco de dados)
export const MOCK_PURCHASES: Purchase[] = [
  {
    id: '1',
    userId: 'user1',
    themeId: '1',
    amount: 20,
    date: '2024-01-15',
    status: 'completed',
    paymentMethod: 'NETELLER'
  },
  {
    id: '2',
    userId: 'user2',
    themeId: '2',
    amount: 20,
    date: '2024-01-14',
    status: 'completed',
    paymentMethod: 'NETELLER'
  },
  {
    id: '3',
    userId: 'user3',
    themeId: '3',
    amount: 20,
    date: '2024-01-13',
    status: 'completed',
    paymentMethod: 'NETELLER'
  }
];

// Função para calcular estatísticas do admin
export const calculateAdminStats = (purchases: Purchase[]): AdminStats => {
  const completedPurchases = purchases.filter(p => p.status === 'completed');
  const totalRevenue = completedPurchases.reduce((sum, p) => sum + p.amount, 0);
  const totalSales = completedPurchases.length;
  
  // Calcular receita do mês atual
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthlyRevenue = completedPurchases
    .filter(p => {
      const purchaseDate = new Date(p.date);
      return purchaseDate.getMonth() === currentMonth && purchaseDate.getFullYear() === currentYear;
    })
    .reduce((sum, p) => sum + p.amount, 0);

  return {
    totalRevenue,
    totalSales,
    pendingWithdrawals: totalRevenue, // Em produção, subtrair saques já realizados
    monthlyRevenue
  };
};