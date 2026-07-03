import Header from '@/components/Header';

export default function NotFound() {
  return (
    <main>
      <Header />
      <section className="container section center">
        <div className="card">
          <h1>Página não encontrada</h1>
          <p>O endereço solicitado não existe. Volte para a página inicial ou faça login para acessar o painel.</p>
        </div>
      </section>
    </main>
  );
}
