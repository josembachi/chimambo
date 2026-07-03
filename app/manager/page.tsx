'use client';

import Header from '@/components/Header';
import { useAuth } from '@/components/AuthProvider';
import { managerReport } from '@/lib/mockData';

export default function ManagerDashboardPage() {
  const { user } = useAuth();

  if (!user || user.role !== 'manager') {
    return (
      <main>
        <Header />
        <section className="container section center">
          <div className="card">
            <h1>Acesso restrito</h1>
            <p>Somente gestores podem acessar este painel.</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <Header />
      <section className="container section">
        <div className="panel">
          <h1>Dashboard do Gestor</h1>
          <p className="muted">Visão completa de pedidos, recrutamento e relatórios administrativos.</p>
        </div>

        <div className="grid grid-3" style={{ marginTop: 20 }}>
          {managerReport.summary.map((item) => (
            <div key={item.label} className="card">
              <strong>{item.value}</strong>
              <p>{item.label}</p>
            </div>
          ))}
        </div>

        <div className="dashboard-grid" style={{ marginTop: 24 }}>
          <div className="panel">
            <h3>Estatísticas</h3>
            <div className="list">
              {managerReport.statistics.map((stat) => (
                <div className="item" key={stat.label}>
                  <strong>{stat.label}</strong>
                  <div className="small">{stat.value}%</div>
                  <div className="bar" style={{ marginTop: 10 }}>
                    <span style={{ width: `${stat.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <h3>Relatórios rápidos</h3>
            <div className="list">
              {managerReport.recentRequests.map((request) => (
                <div className="item" key={request.id}>
                  <strong>{request.project}</strong>
                  <div className="small">{request.client}</div>
                  <div className="muted">{request.status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="panel" style={{ marginTop: 24 }}>
          <h3>Documentos de recrutamento</h3>
          <div className="grid grid-3">
            {managerReport.recruitmentDocuments.map((doc) => (
              <div key={doc.title} className="card">
                <strong>{doc.title}</strong>
                <p className="muted">Status: {doc.status}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
