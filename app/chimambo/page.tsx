"use client";
import React, { useEffect, useState } from "react";

export default function ChimamboPage() {
  const [page, setPage] = useState("home");
  const [currentUser, setCurrentUser] = useState(null as any);

  useEffect(() => {
    const path = window.location.pathname === "/" ? "home" : window.location.pathname.replace(/^\//, "");
    setPage(path === "" ? "home" : path);
    const raw = localStorage.getItem("chimambo-user");
    if (raw) setCurrentUser(JSON.parse(raw));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function onPop(e: PopStateEvent) {
    const p = (e as any).state?.page || (window.location.pathname === "/" ? "home" : window.location.pathname.replace(/^\//, ""));
    setPage(p || "home");
  }

  function navigate(p: string) {
    setPage(p === "" ? "home" : p);
    const url = p === "home" ? "/" : `/${p}`;
    window.history.pushState({ page: p }, "", url);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showToast(message: string) {
    alert(message);
  }

  function enviarParaWhatsApp(mensagem: string) {
    const WHATSAPP_NUMERO = "244972614174";
    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
    const w = window.open(url, "_blank");
    if (!w) showToast("Não foi possível abrir o WhatsApp. Copie a mensagem e envie manualmente.");
  }

  function saveUser(user: any) {
    setCurrentUser(user);
    localStorage.setItem("chimambo-user", JSON.stringify(user));
  }

  function renderDashboard() {
    if (!currentUser)
      return (
        <div className="panel">
          <h3>Acesso restrito</h3>
          <p>Faça login para ver o painel.</p>
          <button className="btn btn-primary" onClick={() => navigate("auth")}>Entrar</button>
        </div>
      );

    const isManager = currentUser.role === "gestor";
    return (
      <>
        {isManager ? (
          <>
            <div className="grid">
              <div className="card"><h3>Pedidos ativos</h3><p style={{ fontSize: "2rem", color: "var(--blue)" }}>18</p></div>
              <div className="card"><h3>Candidaturas</h3><p style={{ fontSize: "2rem", color: "var(--blue)" }}>72</p></div>
              <div className="card"><h3>Documentos</h3><p style={{ fontSize: "2rem", color: "var(--blue)" }}>128</p></div>
            </div>
          </>
        ) : (
          <>
            <div className="grid">
              <div className="card"><h3>Pedidos</h3><p style={{ fontSize: "2rem", color: "var(--blue)" }}>3</p></div>
              <div className="card"><h3>Candidaturas</h3><p style={{ fontSize: "2rem", color: "var(--blue)" }}>2</p></div>
              <div className="card"><h3>Documentos</h3><p style={{ fontSize: "2rem", color: "var(--blue)" }}>5</p></div>
            </div>
          </>
        )}
      </>
    );
  }

  return (
    <div className="chimambo-root">
      <header>
        <div className="container navbar">
          <a href="#" className="logo" onClick={(e) => { e.preventDefault(); navigate("home"); }}>
            <div className="logo-badge">🌿</div>
            <span>Chimambo <strong>SU</strong></span>
          </a>
          <nav className="nav-links">
            <a href="#" className={page === "home" ? "active" : ""} onClick={(e) => { e.preventDefault(); navigate("home"); }}>Início</a>
            <a href="#" className={page === "servicos" ? "active" : ""} onClick={(e) => { e.preventDefault(); navigate("servicos"); }}>Serviços</a>
            <a href="#" className={page === "sobre" ? "active" : ""} onClick={(e) => { e.preventDefault(); navigate("sobre"); }}>Sobre</a>
            <a href="#" className={page === "contacto" ? "active" : ""} onClick={(e) => { e.preventDefault(); navigate("contacto"); }}>Contacto</a>
            <a href="#" className={page === "recrutamento" ? "active" : ""} onClick={(e) => { e.preventDefault(); navigate("recrutamento"); }}>Recrutamento</a>
            <a href="#" className={page === "dashboard" ? "active" : ""} onClick={(e) => { e.preventDefault(); navigate("dashboard"); }}>Painel</a>
          </nav>
          <div className="header-actions">
            <a href="#" className="btn btn-ghost" onClick={(e) => { e.preventDefault(); navigate("auth"); }}>Entrar</a>
            <a href="#" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); navigate("pedido"); }}>Pedir serviço</a>
          </div>
        </div>
      </header>

      <main>
        {page === "home" && (
          <section className="page">
            <div className="container hero">
              <div className="hero-grid">
                <div className="hero-copy">
                  <div className="pill">Plataforma corporativa</div>
                  <h1>Bem-vindo — Soluções de confiança para a sua casa e empresa</h1>
                  <p>Na Chimambo SU ajudamos a simplificar o seu dia: solicite serviços, acompanhe execuções e fale diretamente com a nossa equipa. Rápido, transparente e confiável.</p>
                  <div className="hero-actions">
                    <a className="btn btn-primary" href="#" onClick={(e) => { e.preventDefault(); navigate("auth"); }}>Abrir painel</a>
                    <a className="btn btn-secondary" href="#" onClick={(e) => { e.preventDefault(); navigate("pedido"); }}>Solicitar serviço</a>
                  </div>
                </div>
                <div className="hero-panel">
                  <h3>Como pode usar a Chimambo</h3>
                  <p className="small">Peça um serviço em minutos e acompanhe tudo até à entrega. Fale connosco por WhatsApp para suporte rápido.</p>
                  <div className="metrics">
                    <div className="metric"><strong>+500</strong><span>Clientes satisfeitos</span></div>
                    <div className="metric"><strong>+1k</strong><span>Pedidos concluídos</span></div>
                    <div className="metric"><strong>120</strong><span>Profissionais disponíveis</span></div>
                  </div>
                  <div style={{ marginTop: 16 }}>
                    <div className="small">• Solicite serviços domésticos e para empresas</div>
                    <div className="small">• Acompanhe o estado do seu pedido</div>
                    <div className="small">• Contacto direto via WhatsApp</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === "servicos" && (
          <section className="page">
            <div className="section">
              <div className="container">
                <div className="section-title"><h2>Serviços da Chimambo SU</h2><p>Estrutura e apoio para clientes, famílias e empresas.</p></div>
                <div className="grid">
                  <div className="card"><h3>Doméstica</h3><p>Limpeza e organização com equipa profissional e de confiança.</p></div>
                  <div className="card"><h3>Babá</h3><p>Cuidados responsáveis para os seus filhos, com calma e segurança.</p></div>
                  <div className="card"><h3>Jardinagem</h3><p>Manutenção de jardins e exteriores com detalhe e cuidado.</p></div>
                  <div className="card"><h3>Consultoria Digital</h3><p>Estratégia digital e apoio para potenciar a presença da marca.</p></div>
                  <div className="card"><h3>Manutenção & Suporte</h3><p>Assistência contínua e organização para processos mais simples.</p></div>
                  <div className="card"><h3>Recrutamento</h3><p>Seleção e acompanhamento de perfis para cada necessidade.</p></div>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === "sobre" && (
          <section className="page">
            <div className="section">
              <div className="container split">
                <div className="panel"><h3>Sobre a Chimambo SU</h3><p>A Chimambo SU é uma empresa angolana dedicada a oferecer soluções práticas, profissionais e organizadas para clientes, recrutamento e gestão operacional.</p></div>
                <div className="panel"><h3>Valores</h3><ul><li>Qualidade e rigor em tudo o que fazemos</li><li>Atendimento próximo e profissional</li><li>Modernização dos processos</li><li>Transparência com clientes e candidatos</li></ul></div>
              </div>
            </div>
          </section>
        )}

        {page === "contacto" && (
          <section className="page">
            <div className="section">
              <div className="container">
                <div className="panel"><h3>Contacto</h3>
                  <form onSubmit={(e) => { e.preventDefault(); const nome = (e.target as any).contactNome.value; const email = (e.target as any).contactEmail.value; const mensagem = (e.target as any).contactMensagem.value; let texto = `Olá! Tenho uma mensagem através do site.\n\n*Nome:* ${nome}\n*Email:* ${email}\n*Mensagem:* ${mensagem}`; enviarParaWhatsApp(texto); showToast('Mensagem enviada.'); (e.target as any).reset(); }}>
                    <div className="form-group"><label>Nome</label><input name="contactNome" required /></div>
                    <div className="form-group"><label>Email</label><input name="contactEmail" type="email" required /></div>
                    <div className="form-group"><label>Mensagem</label><textarea name="contactMensagem" required /></div>
                    <button className="btn btn-primary" type="submit" style={{ width: '100%' }}>Enviar mensagem</button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === "recrutamento" && (
          <section className="page">
            <div className="section">
              <div className="container">
                <div className="panel">
                  <h3>Candidate-se</h3>
                  <form onSubmit={(e) => { e.preventDefault(); const nome = (e.target as any).titulo.value; const servico = (e.target as any).disciplinaMaterial.value; const descricao = (e.target as any).descricao.value; let mensagem = `Olá! Gostaria de me candidatar a um serviço.\n\n*Nome:* ${nome}\n*Serviço:* ${servico}\n*Sobre:* ${descricao}`; enviarParaWhatsApp(mensagem); showToast('Candidatura enviada para o WhatsApp.'); (e.target as any).reset(); }}>
                    <div className="form-group"><label>Nome completo</label><input name="titulo" required /></div>
                    <div className="form-group"><label>Serviço pretendido</label><select name="disciplinaMaterial"><option>Doméstica</option><option>Babá</option><option>Jardinagem</option><option>Consultoria Digital</option><option>Manutenção & Suporte</option><option>Recrutamento</option></select></div>
                    <div className="form-group"><label>Currículo</label><input name="arquivo" type="file" /></div>
                    <div className="form-group"><label>Descrição</label><textarea name="descricao" /></div>
                    <button className="btn btn-primary" type="submit" style={{ width: '100%' }}>Enviar candidatura</button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === "pedido" && (
          <section className="page">
            <div className="section">
              <div className="container">
                <div className="panel">
                  <h3>Solicitar serviço</h3>
                  <form onSubmit={(e) => { e.preventDefault(); const servico = (e.target as any).pedidoServico.value; const descricao = (e.target as any).pedidoDescricao.value; const periodicidade = (e.target as any).pedidoOrcamento.value; const nome = (e.target as any).pedidoNome.value; const email = (e.target as any).pedidoEmail.value; const telefone = (e.target as any).pedidoTelefone.value; let texto = `Olá! Gostaria de solicitar um serviço.\n\n*Serviço:* ${servico}\n*Descrição:* ${descricao}\n*Periodicidade:* ${periodicidade}\n*Nome:* ${nome}\n*Email:* ${email}\n*Telefone:* ${telefone}`; enviarParaWhatsApp(texto); showToast('Pedido enviado.'); (e.target as any).reset(); }}>
                    <div className="form-group"><label>Tipo de serviço</label><select name="pedidoServico"><option>Doméstica</option><option>Babá</option><option>Jardinagem</option><option>Consultoria Digital</option><option>Manutenção & Suporte</option><option>Outros</option></select></div>
                    <div className="form-group"><label>Descrição</label><textarea name="pedidoDescricao" required /></div>
                    <div className="form-group"><label>Periodicidade</label><select name="pedidoOrcamento"><option>Diário</option><option>Semanal</option><option>Mensal</option><option>Anual</option></select></div>
                    <div className="form-group"><label>Seu nome</label><input name="pedidoNome" required /></div>
                    <div className="form-group"><label>Email</label><input name="pedidoEmail" type="email" required /></div>
                    <div className="form-group"><label>Telefone</label><input name="pedidoTelefone" type="tel" required /></div>
                    <button className="btn btn-secondary" type="submit" style={{ width: '100%' }}>Enviar pedido</button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === "auth" && (
          <section className="page">
            <div className="section">
              <div className="container">
                <div className="panel" style={{ maxWidth: 620, margin: '0 auto' }}>
                  <h3>Acesso à plataforma</h3>
                  <form onSubmit={(e) => { e.preventDefault(); const email = (e.target as any).authEmail.value; const senha = (e.target as any).authSenha.value; const role = (e.target as any).authRole.value; if (!email || !senha) { showToast('Preencha todos os campos.'); return; } const user = { name: role === 'gestor' ? 'Gestor Chimambo' : 'Cliente Chimambo', email, role, company: role === 'gestor' ? 'Chimambo SU' : 'Cliente' }; saveUser(user); showToast('Sessão iniciada com sucesso.'); navigate('dashboard'); }}>
                    <div className="form-group"><label>Email</label><input name="authEmail" type="email" required /></div>
                    <div className="form-group"><label>Senha</label><input name="authSenha" type="password" required /></div>
                    <div className="form-group"><label>Tipo de acesso</label><select name="authRole"><option value="cliente">Cliente</option><option value="gestor">Gestor</option></select></div>
                    <button className="btn btn-primary" type="submit" style={{ width: '100%' }}>Entrar</button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === "dashboard" && (
          <section className="page">
            <div className="section">
              <div className="container">
                <div className="panel"><h3>Painel</h3><p className="small">{currentUser ? `Bem-vindo, ${currentUser.name}.` : 'Ainda não iniciou sessão.'}</p></div>
                <div id="dashboard-content">{renderDashboard()}</div>
              </div>
            </div>
          </section>
        )}

      </main>

      <footer>
        <div className="container">
          <div className="footer-grid">
            <div><h4>Chimambo SU</h4><p>Gestão profissional para clientes, recrutamento e pedidos.</p></div>
            <div><h4>Empresa</h4><ul><li><a href="#" onClick={(e) => { e.preventDefault(); navigate('sobre'); }}>Sobre nós</a></li></ul></div>
            <div><h4>Serviços</h4><ul><li>Doméstica</li><li>Babá</li><li>Jardinagem</li><li>Consultoria Digital</li></ul></div>
            <div><h4>Contacto</h4><ul><li><a href="mailto:manning.chimambo@gmail.com">manning.chimambo@gmail.com</a></li><li><a href="tel:+244972614174">+244 972 614 174</a></li></ul></div>
          </div>
          <div className="footer-bottom">© 2026 Chimambo SU Lda. Todos os direitos reservados.</div>
        </div>
      </footer>
    </div>
  );
}
