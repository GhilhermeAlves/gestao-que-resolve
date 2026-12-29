export type ServiceCategoryId =
  | "todos"
  | "gestao-ia"
  | "sites-digital"
  | "rotina-protecao"
  | "marca-publico"
  | "legalizacao-seguranca";

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
}

export interface SiteTier {
  model: string;
  delivery: string;
  highlight: string;
}

export interface ServiceItem {
  id: number;
  code: string;
  title: string;
  shortTitle: string;
  category: Exclude<ServiceCategoryId, "todos">;
  categoryLabel: string;
  summary: string;
  description: string;
  badge?: "DESTAQUE" | "NOVO" | "24/7" | "PODER PÚBLICO";
  isProtagonist?: boolean;
  bullets?: string[];
  siteTiers?: SiteTier[];
  note?: string;
  disclaimer?: string;
  accentKeyword: string;
  metricTag: string;
  iconName:
    | "compass"
    | "graduation-cap"
    | "bot"
    | "wrench"
    | "globe"
    | "shield-check"
    | "file-text"
    | "share-2"
    | "smartphone"
    | "wallet"
    | "award"
    | "key-round"
    | "palette"
    | "landmark"
    | "building-2"
    | "hard-hat";
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: "todos", label: "Todos (16)", shortLabel: "Todos" },
  { id: "gestao-ia", label: "Gestão & IA (4)", shortLabel: "Gestão & IA" },
  { id: "sites-digital", label: "Sites & Digital (4)", shortLabel: "Digital" },
  { id: "rotina-protecao", label: "Rotina & Proteção (4)", shortLabel: "Rotina" },
  { id: "marca-publico", label: "Marca & Poder Público (2)", shortLabel: "Público" },
  { id: "legalizacao-seguranca", label: "Legalização & SST (2)", shortLabel: "Legal & SST" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    code: "01",
    title: "Consultoria de gestão",
    shortTitle: "Consultoria",
    category: "gestao-ia",
    categoryLabel: "Gestão, cursos e secretária",
    summary:
      "Olhar de gestor sobre rotina, contas e decisões com ações práticas para colocar a empresa em ordem.",
    description:
      "Organização e controle da empresa. Você recebe um olhar de gestor sobre a rotina, as contas e as decisões do negócio, com ações práticas para colocar em ordem.",
    badge: "DESTAQUE",
    isProtagonist: true,
    accentKeyword: "CLAREZA",
    metricTag: "AÇÕES PRÁTICAS",
    iconName: "compass",
    bullets: [
      "Diagnóstico real da rotina operacional",
      "Organização de contas e fluxo de decisões",
      "Plano prático sem burocracia e sem jargão",
    ],
  },
  {
    id: 2,
    code: "02",
    title: "Cursos práticos e palestras",
    shortTitle: "Cursos & Palestras",
    category: "gestao-ia",
    categoryLabel: "Gestão, cursos e secretária",
    summary:
      "Gestão na prática para você e sua equipe, com linguagem simples e exemplos reais do dia a dia.",
    description:
      "Gestão na prática para você e sua equipe, com linguagem simples e exemplos do dia a dia.",
    accentKeyword: "PRÁTICA",
    metricTag: "DONO & EQUIPE",
    iconName: "graduation-cap",
    bullets: [
      "Conteúdo aplicável já no dia seguinte",
      "Linguagem direta, feita para quem toca operação",
      "Formato sob medida para sua equipe",
    ],
  },
  {
    id: 3,
    code: "03",
    title: "Ana, a Secretária da Gestão",
    shortTitle: "Ana 24/7",
    category: "gestao-ia",
    categoryLabel: "Gestão, cursos e secretária",
    summary:
      "Secretária digital no WhatsApp 24/7 com mentoria na implantação para agenda, lembretes, contas e mensagens.",
    description:
      "Você cria a sua secretária digital no WhatsApp, com mentoria na implantação. Ela trabalha para você 24 horas por dia, 7 dias por semana, e ajuda na agenda, nos lembretes, nas contas e nas mensagens.",
    badge: "24/7",
    accentKeyword: "AUTOMAÇÃO",
    metricTag: "WHATSAPP 24/7",
    iconName: "bot",
    bullets: [
      "Mentoria guiada durante a implantação",
      "Apoio em agenda, lembretes, contas e mensagens",
      "Disponível 24 horas por dia, 7 dias por semana",
    ],
  },
  {
    id: 4,
    code: "04",
    title: "Manutenção da Ana",
    shortTitle: "Manutenção Ana",
    category: "gestao-ia",
    categoryLabel: "Gestão, cursos e secretária",
    summary:
      "Suporte técnico mensal, 2 atualizações por mês e reinstalação caso troque de aparelho ou número.",
    description:
      "O cuidado da sua Ana todo mês, para a sua secretária ficar sempre ativa e trabalhando: suporte técnico e 2 atualizações por mês na configuração, nos lembretes e nas informações. Se você trocar ou perder o aparelho, ou mudar de número e de conta de WhatsApp, a gente reinstala e reconfigura a sua Ana.",
    accentKeyword: "CONTÍNUO",
    metricTag: "2 ATUALIZAÇÕES/MÊS",
    iconName: "wrench",
    bullets: [
      "Suporte técnico mensal contínuo",
      "2 atualizações por mês em configuração, lembretes e informações",
      "Reinstalação/reconfiguração se trocar aparelho, número ou conta",
    ],
  },
  {
    id: 5,
    code: "05",
    title: "Criação de sites",
    shortTitle: "Criação de Sites",
    category: "sites-digital",
    categoryLabel: "Sites e presença digital",
    summary:
      "Site personalizado pronto para o cliente encontrar você e chamar direto no WhatsApp — entregas em 5, 7 ou 10 dias.",
    description:
      "Site personalizado de acordo com o seu negócio, pronto para o cliente encontrar você e chamar no WhatsApp. Você escolhe o modelo pelo tamanho do seu projeto.",
    badge: "DESTAQUE",
    isProtagonist: true,
    accentKeyword: "PRESENÇA",
    metricTag: "5 · 7 · 10 DIAS",
    iconName: "globe",
    siteTiers: [
      { model: "Essencial", delivery: "5 dias", highlight: "Direto ao ponto para aparecer e vender" },
      { model: "Profissional", delivery: "7 dias", highlight: "Mais seções, prova e conversão" },
      { model: "Catálogo", delivery: "10 dias", highlight: "Vitrine completa de produtos/serviços" },
    ],
    note: "Pagamento facilitado. Me fala como fica bom para você, que a gente negocia.",
  },
  {
    id: 6,
    code: "06",
    title: "Cuidado do Site",
    shortTitle: "Cuidado do Site",
    category: "sites-digital",
    categoryLabel: "Sites e presença digital",
    summary:
      "Hospedagem e domínio inclusos (no seu nome) e até 2 alterações simples por mês para manter tudo no ar.",
    description:
      "Seu site no ar, cuidado todo mês. Hospedagem e domínio incluídos, com o domínio no seu nome, e até 2 alterações simples por mês. O serviço é contratado junto com a criação do site.",
    accentKeyword: "NO AR",
    metricTag: "DOMÍNIO NO SEU NOME",
    iconName: "shield-check",
    note: "Contratado junto com a criação do site.",
    bullets: [
      "Hospedagem e domínio inclusos",
      "Domínio registrado no nome do cliente",
      "Até 2 alterações simples por mês",
    ],
  },
  {
    id: 7,
    code: "07",
    title: "Catálogo personalizado",
    shortTitle: "Catálogo PDF",
    category: "sites-digital",
    categoryLabel: "Sites e presença digital",
    summary:
      "Catálogo de produtos e serviços em PDF pronto para enviar no WhatsApp, e-mail e imprimir.",
    description:
      "Você informa o que precisa e a empresa monta o catálogo de produtos e serviços do seu negócio. Entregue em PDF, pronto para WhatsApp, e-mail e impressão.",
    accentKeyword: "VENDAS",
    metricTag: "PRONTO P/ WHATSAPP",
    iconName: "file-text",
    bullets: [
      "Diagramação profissional dos produtos e serviços",
      "Arquivo otimizado para WhatsApp e e-mail",
      "Alta qualidade pronta para impressão",
    ],
  },
  {
    id: 8,
    code: "08",
    title: "Social media",
    shortTitle: "Social Media",
    category: "sites-digital",
    categoryLabel: "Sites e presença digital",
    summary:
      "Redes sociais com presença profissional todos os dias, incluindo gestão de influenciadores digitais.",
    description:
      "Redes sociais cuidadas com cara profissional, para o seu negócio aparecer bem todos os dias. Inclui gestão de influenciadores digitais.",
    accentKeyword: "VISIBILIDADE",
    metricTag: "REDES + INFLUENCERS",
    iconName: "share-2",
    bullets: [
      "Gestão diária com visual consistente da marca",
      "Comunicação alinhada ao seu cliente real",
      "Inclui gestão de influenciadores digitais",
    ],
  },
  {
    id: 9,
    code: "09",
    title: "Mentoria digital 50+",
    shortTitle: "Mentoria 50+",
    category: "rotina-protecao",
    categoryLabel: "Rotina, proteção e documentos",
    summary:
      "Apoio paciente no celular, e-mail, senhas e agenda — com cofre de senhas na nuvem só seu.",
    description:
      "Ajuda para usar celular, e-mail, senhas e agenda sem complicação. Você aprende no seu ritmo e monta um cofre de senhas na nuvem, no seu próprio celular, para nunca mais perder uma senha importante, como a do gov.br. As suas senhas ficam só com você.",
    accentKeyword: "AUTONOMIA",
    metricTag: "COFRE NA NUVEM",
    iconName: "smartphone",
    bullets: [
      "Aprendizado no seu ritmo, sem pressa",
      "Organização de celular, e-mail, senhas e agenda",
      "Cofre de senhas na nuvem — acesso exclusivo seu",
    ],
  },
  {
    id: 10,
    code: "10",
    title: "BPO financeiro",
    shortTitle: "BPO Financeiro",
    category: "rotina-protecao",
    categoryLabel: "Rotina, proteção e documentos",
    summary:
      "Contas a pagar/receber, conciliação bancária, fluxo de caixa e relatório direto: entrou, saiu, sobrou.",
    description:
      "Contas a pagar e a receber organizadas e agendadas, conciliação bancária, fluxo de caixa e relatório do mês: entrou, saiu, sobrou. Um serviço de rotina financeira.",
    badge: "DESTAQUE",
    isProtagonist: true,
    accentKeyword: "CAIXA",
    metricTag: "ENTROU · SAIU · SOBROU",
    iconName: "wallet",
    bullets: [
      "Contas a pagar e receber organizadas e agendadas",
      "Conciliação bancária e fluxo de caixa atualizados",
      "Relatório mensal claro: entrou, saiu, sobrou",
    ],
    disclaimer: "Este é um serviço de rotina financeira. Ele não substitui o contador.",
  },
  {
    id: 11,
    code: "11",
    title: "Registro de marca",
    shortTitle: "Registro de Marca",
    category: "rotina-protecao",
    categoryLabel: "Rotina, proteção e documentos",
    summary:
      "Pedido e acompanhamento do registro do nome e logo da sua empresa no INPI, no seu nome.",
    description:
      "O nome e a logo do seu negócio protegidos no INPI, com o registro no seu nome. É a segurança de que a marca que você construiu é sua.",
    accentKeyword: "PROTEÇÃO",
    metricTag: "INPI",
    iconName: "award",
    bullets: [
      "Registro solicitado no nome do cliente",
      "Preparação e acompanhamento completo do pedido",
      "Segurança jurídica para o nome e logo construídos",
    ],
    disclaimer:
      "O pedido é preparado e acompanhado, sem garantia de aprovação nem de prazo, porque quem decide é o INPI.",
  },
  {
    id: 12,
    code: "12",
    title: "Certificado digital",
    shortTitle: "Certificado Digital",
    category: "rotina-protecao",
    categoryLabel: "Rotina, proteção e documentos",
    summary:
      "Emissão para CPF e CNPJ com parceiro autorizado, sem precisar sair de casa ou da empresa.",
    description:
      "Certificado digital para CPF e CNPJ, emitido com empresa parceira autorizada. Prático para assinar documentos e resolver obrigações sem sair de casa ou da empresa.",
    accentKeyword: "AGILIDADE",
    metricTag: "CPF & CNPJ",
    iconName: "key-round",
    bullets: [
      "Disponível para CPF e CNPJ",
      "Emitido com empresa parceira autorizada",
      "Praticidade para assinar documentos e obrigações",
    ],
  },
  {
    id: 13,
    code: "13",
    title: "Identidade visual e comunicação visual",
    shortTitle: "Identidade Visual",
    category: "marca-publico",
    categoryLabel: "Identidade visual e poder público",
    summary:
      "Logomarca personalizada, cartão de visita, papel timbrado, receituário e demais peças prontas para gráfica.",
    description:
      "Criação de logomarca personalizada, do seu gosto, e a identidade visual completa do seu negócio: arte para cartão de visita, papel de carta personalizado, bloco de receituário personalizado e as demais peças que você precisar. Você recebe os arquivos em alta qualidade, prontos para a gráfica imprimir quando você quiser.",
    accentKeyword: "MARCA",
    metricTag: "ARQUIVOS EM ALTA",
    iconName: "palette",
    bullets: [
      "Logomarca personalizada de acordo com seu negócio",
      "Cartão de visita, papel timbrado e bloco de receituário",
      "Arquivos em alta resolução prontos para gráfica",
    ],
  },
  {
    id: 14,
    code: "14",
    title: "Empresa em Dia para Licitar e Receber",
    shortTitle: "Empresa em Dia",
    category: "marca-publico",
    categoryLabel: "Identidade visual e poder público",
    summary:
      "Diagnóstico, alertas de 30, 15 e 7 dias, cadastros CAGEF/CAGEC/SIGCON-MG/SICAF, apoio em edital e relatório mensal.",
    description:
      "Para empresas que atendem o poder público ou recebem emendas parlamentares. O serviço mantém a sua empresa apta a licitar e a receber recursos, com documentos, certidões, alvarás e cadastros sempre em dia.",
    badge: "PODER PÚBLICO",
    accentKeyword: "PRONTIDÃO",
    metricTag: "ALERTAS 30 · 15 · 7D",
    iconName: "landmark",
    bullets: [
      "Diagnóstico de documentos e alvarás: levantamento completo do que tem e do que falta regularizar",
      "Controle de vencimentos com alertas de 30, 15 e 7 dias (certidões federais, estaduais, municipais, CRF FGTS, trabalhista, falência e alvarás)",
      "Cadastros e manutenção: CAGEF, CAGEC, SIGCON-MG e SICAF quando precisar",
      "Apoio em licitação: leitura do edital e cuidado com a habilitação",
      "Relatório mensal simples: o que está apto e o que está pendente, em linguagem clara",
    ],
    disclaimer:
      "Este serviço mantém a sua empresa apta e em dia. Ele não promete que você vai ganhar uma licitação, nem que vai receber uma emenda. O serviço também não substitui o seu contador nem o seu advogado.",
  },
  {
    id: 15,
    code: "15",
    title: "Legalização de Empresas",
    shortTitle: "Legalização",
    category: "legalizacao-seguranca",
    categoryLabel: "Legalização e segurança do trabalho",
    summary:
      "A vida legal e cadastral cuidada do começo ao fim: abrir, mudar, alvarás, regularizar e encerrar.",
    description:
      "A vida legal e cadastral da sua empresa cuidada do começo ao fim: abrir, mudar, manter em dia e, quando for o caso, fechar com tudo regularizado. O trabalho é executado com parceiro de legalização e contabilidade do nosso ecossistema.",
    badge: "NOVO",
    isProtagonist: true,
    accentKeyword: "REGULARIDADE",
    metricTag: "DO INÍCIO AO FIM",
    iconName: "building-2",
    bullets: [
      "Abertura de empresas: viabilidade, contrato social, Junta Comercial, CNPJ, inscrições estadual/municipal e alvará inicial",
      "Alterações contratuais: endereço, sócios, capital social, nome fantasia, novas atividades e filiais",
      "Alvarás e licenças: funcionamento, vigilância sanitária, Corpo de Bombeiros e renovações com controle de vencimento",
      "Regularização: CNPJ inapto, certidões negativas federais/estaduais/municipais, trabalhistas, FGTS e pendências cadastrais",
      "Encerramento: distrato social e baixa das inscrições nas três esferas",
    ],
    disclaimer:
      "As taxas dos órgãos públicos (como Junta Comercial e prefeitura) são por conta do cliente. Este serviço não substitui o seu contador nem o seu advogado, e não promete prazo de órgão público.",
  },
  {
    id: 16,
    code: "16",
    title: "Técnico de Segurança do Trabalho",
    shortTitle: "Segurança do Trabalho",
    category: "legalizacao-seguranca",
    categoryLabel: "Legalização e segurança do trabalho",
    summary:
      "Apoio preventivo em rotina de segurança do trabalho, orientações e organização documental com parceiro habilitado.",
    description:
      "Atendimento e encaminhamento em segurança do trabalho para empresas que precisam manter equipe protegida, orientações preventivas em dia e documentação organizada — executado com profissional técnico habilitado do nosso ecossistema.",
    badge: "NOVO",
    accentKeyword: "PREVENÇÃO",
    metricTag: "PARCEIRO HABILITADO",
    iconName: "hard-hat",
    bullets: [
      "Apoio na organização de rotinas preventivas e treinamentos",
      "Encaminhamento de documentação técnica junto a profissional habilitado",
      "Visão prática integrada às licenças, alvarás e exigências da empresa",
    ],
    note: "Escopo detalhado confirmado no diagnóstico inicial conforme o grau de risco e o porte da sua empresa.",
    disclaimer:
      "Serviço prestado por profissional habilitado do ecossistema. Laudos, vistorias e exigências legais específicas dependem de avaliação técnica do segmento e de taxas/órgãos competentes.",
  },
];

export const LEGALIZACAO_PILLARS = [
  {
    step: "01",
    title: "Abertura de empresas",
    description:
      "Consulta de viabilidade, contrato social, registro na Junta Comercial, CNPJ, inscrições estadual e municipal e alvará inicial, com definição do tipo de empresa e CNAEs feita junto com o seu contador.",
  },
  {
    step: "02",
    title: "Alterações contratuais",
    description:
      "Mudança de endereço, entrada e saída de sócios, aumento de capital social, troca de nome fantasia, inclusão de novas atividades e abertura de filiais.",
  },
  {
    step: "03",
    title: "Alvarás e licenças",
    description:
      "Alvará de funcionamento, licença da vigilância sanitária, certificado do Corpo de Bombeiros e renovações — com controle de vencimentos para nada vencer sem você saber.",
  },
  {
    step: "04",
    title: "Regularização",
    description:
      "CNPJ inapto, certidões negativas federais, estaduais, municipais, trabalhistas e do FGTS, e pendências cadastrais resolvidas.",
  },
  {
    step: "05",
    title: "Encerramento",
    description:
      "Distrato social e baixa das inscrições nas três esferas, para fechar a empresa do jeito certo e sem dor de cabeça depois.",
  },
];

export const COMPARISON_DATA = {
  legalizacao: {
    id: 15,
    code: "15",
    badge: "NOVO SERVIÇO",
    title: "Legalização de Empresas",
    subtitle: "Ciclo cadastral completo: abrir, mudar, regularizar e fechar.",
    points: [
      "Abertura com CNPJ, inscrições e alvará inicial",
      "Alterações de endereço, sócios, capital e CNAEs",
      "Alvarás de funcionamento, vigilância e Bombeiros",
      "Regularização de CNPJ inapto e pendências",
      "Encerramento e baixa nas três esferas",
    ],
    footerNote: "Ideal para quem vai abrir, mudar, regularizar ou encerrar a empresa.",
  },
  empresaEmDia: {
    id: 14,
    code: "14",
    badge: "PODER PÚBLICO",
    title: "Empresa em Dia para Licitar e Receber",
    subtitle: "Manutenção contínua para disputar licitações e receber emendas.",
    points: [
      "Diagnóstico completo de documentos e alvarás",
      "Alertas automáticos de 30, 15 e 7 dias antes do vencimento",
      "Cadastros ativos: CAGEF, CAGEC, SIGCON-MG e SICAF",
      "Leitura do edital e cuidado com a habilitação",
      "Relatório mensal claro: apto × pendente",
    ],
    footerNote: "Ideal para quem vende para o poder público ou recebe emendas parlamentares.",
  },
};
