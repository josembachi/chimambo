export type Role = 'client' | 'manager';

export const demoClients = [
  {
    name: 'Ana Silva',
    email: 'ana@chimambo.com',
    role: 'client' as Role,
    company: 'Agência Digital Nova',
    requests: [
      { id: 'REQ-1148', service: 'Landing page institucional', status: 'Em execução', date: '12/06/2026', amount: 'R$ 12.500' },
      { id: 'REQ-1155', service: 'Gestão de redes sociais', status: 'Aguardando', date: '21/06/2026', amount: 'R$ 4.200' },
      { id: 'REQ-1161', service: 'Portal de recrutamento', status: 'Finalizado', date: '28/06/2026', amount: 'R$ 18.900' },
    ],
    applications: [
      { id: 'APP-002', vacancy: 'Analista de Marketing', status: 'Em avaliação', submitted: '24/06/2026' },
      { id: 'APP-003', vacancy: 'Desenvolvedor Front-end', status: 'Convocado', submitted: '30/06/2026' },
    ],
  },
  {
    name: 'Carlos Mendes',
    email: 'carlos@chimambo.com',
    role: 'client' as Role,
    company: 'Grupo Pixel',
    requests: [
      { id: 'REQ-1120', service: 'Identidade visual', status: 'Finalizado', date: '03/06/2026', amount: 'R$ 8.100' },
      { id: 'REQ-1137', service: 'E-commerce', status: 'Em execução', date: '18/06/2026', amount: 'R$ 26.400' },
    ],
    applications: [
      { id: 'APP-001', vacancy: 'UX Designer', status: 'Entrevista agendada', submitted: '17/06/2026' },
    ],
  },
];

export const demoManager = {
  name: 'Gestor Chimambo',
  email: 'manager@chimambo.com',
  role: 'manager' as Role,
  company: 'Chimambo SU',
  requests: [],
  applications: [],
};

export const managerReport = {
  summary: [
    { label: 'Pedidos ativos', value: '18' },
    { label: 'Candidaturas recebidas', value: '72' },
    { label: 'Documentos enviados', value: '128' },
  ],
  statistics: [
    { label: 'Taxa de conversão', value: 82 },
    { label: 'Pedidos atendidos', value: 74 },
    { label: 'Recrutamento fechado', value: 31 },
  ],
  recentRequests: [
    { id: 'REQ-1187', project: 'CRM personalizado', client: 'Agência Nova', status: 'Em execução' },
    { id: 'REQ-1194', project: 'Plataforma de vagas', client: 'Grupo Pixel', status: 'Aguardando' },
    { id: 'REQ-1198', project: 'Campanha de lançamento', client: 'Start Hub', status: 'Finalizado' },
  ],
  recruitmentDocuments: [
    { title: 'Contrato de recrutamento', status: 'Enviado' },
    { title: 'Formulário de seleção', status: 'Recebido' },
    { title: 'Relatório de perfil', status: 'Pendente' },
  ],
};
