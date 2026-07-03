'use client';

import Header from '@/components/Header';
import { useAuth } from '@/components/AuthProvider';

export default function ClientDashboardPage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <main>
        <Header />
        <section className="container section center">
          <div className="card">
            <h1>Acesso negado</h1>
            <p>Faça login para ver o seu painel.</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <Header />
      <section className="container section">
        <div className="dashboard-grid">
          <div className="panel">
            <h1>Olá, {user.name}</h1>
            <p className="muted">Empresa: {user.company}</p>
            <div className="metrics">
              <span className="metric-pill">Pedidos: {user.requests.length}</span>
              <span className="metric-pill">Candidaturas: {user.applications.length}</span>
            </div>
          </div>

          <div className="panel">
            <h3>Status geral</h3>
            <div className="bar">
              <span style={{ width: '68%' }} />
            </div>
            <p className="small mt-2">68% das solicitações têm atualizações recentes.</p>
          </div>
        </div>

        <div className="grid grid-2" style={{ marginTop: 24 }}>
          <div className="panel">
            <h3>Seus pedidos</h3>
            <div className="list">
              {user.requests.map((request) => (
                <div className="item" key={request.id}>
                  <strong>{request.service}</strong>
                  <div className="small">{request.id} • {request.status}</div>
                  <div className="muted">{request.date} • {request.amount}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <h3>Candidaturas</h3>
            <div className="list">
              {user.applications.map((application) => (
                <div className="item" key={application.id}>
                  <strong>{application.vacancy}</strong>
                  <div className="small">{application.id} • {application.status}</div>
                  <div className="muted">Enviado: {application.submitted}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
