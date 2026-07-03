import Link from 'next/link';
import Header from '@/components/Header';

export default function HomePage() {
  return (
    <main>
      <Header />
      <section className="hero">
        <div className="container hero-card">
          <div>
            <span className="badge">Plataforma Corporativa</span>
            <h1>Gestão de pedidos, recrutamento e relatórios empresariais com confiança.</h1>
            <p>
              Um site profissional construído em Next.js para clientes e gestores: dashboards seguros, relatórios de desempenho e visualização de candidaturas.
            </p>
            <div className="row" style={{ marginTop: 24 }}>
              <Link href="/login" className="btn btn-primary">
                Acessar painel
              </Link>
              <Link href="/manager" className="btn btn-secondary">
                Ver Dashboard Gerencial
              </Link>
            </div>
          </div>
          <div className="card" style={{ minHeight: 360 }}>
            <h3>Ambiente de gestão de projetos</h3>
            <p className="muted">
              Painel inteligente para acompanhar pedidos de serviço, candidaturas de recrutamento e KPIs com gráficos simples e resumos de alta visibilidade.
            </p>
            <div className="stat-grid">
              <div className="stat-box">
                <strong>18</strong>
                Pedidos ativos
              </div>
              <div className="stat-box">
                <strong>72</strong>
                Candidaturas processadas
              </div>
              <div className="stat-box">
                <strong>128</strong>
                Documentos enviados
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="grid grid-2">
          <div className="card">
            <h3>Menu para clientes</h3>
            <p>Clientes acompanham seus pedidos, status e candidaturas em uma experiência clara e moderna.</p>
          </div>
          <div className="card">
            <h3>Área do gestor</h3>
            <p>Somente o gestor tem acesso completo ao dashboard administrativo com relatórios e estatísticas de desempenho.</p>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2>Funcionalidades incluídas</h2>
        <div className="grid grid-3">
          <div className="card">
            <h3>Dashboard profissional</h3>
            <p>Relatórios, pedidos de serviços e recrutamento organizados para decisões rápidas.</p>
          </div>
          <div className="card">
            <h3>Login seguro</h3>
            <p>Fluxo de autenticação simples com distinção entre cliente e gestor.</p>
          </div>
          <div className="card">
            <h3>Dados operacionais</h3>
            <p>Listas de pedidos e candidaturas personalizadas para cada cliente.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
