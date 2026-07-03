'use client';

import { useMemo, useState } from 'react';
import { useAuth } from '@/components/AuthProvider';
import Header from '@/components/Header';

const roles = [
  { value: 'client', label: 'Cliente' },
  { value: 'manager', label: 'Gestor' },
] as const;

export default function LoginPage() {
  const { user, login, loading } = useAuth();
  const [email, setEmail] = useState('ana@chimambo.com');
  const [role, setRole] = useState<'client' | 'manager'>('client');

  const buttonLabel = useMemo(() => {
    if (role === 'manager') return 'Entrar como gestor';
    return 'Entrar como cliente';
  }, [role]);

  if (loading) {
    return <div>Carregando...</div>;
  }

  if (user) {
    return (
      <main>
        <Header />
        <section className="container section center">
          <div className="card">
            <h1>Você já está conectado</h1>
            <p>Use o menu para acessar o painel adequado ou saia para trocar de usuário.</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <Header />
      <section className="container section">
        <div className="card" style={{ maxWidth: 720, margin: '0 auto' }}>
          <h1>Login da plataforma</h1>
          <p className="muted">Faça login como cliente ou gestor para ver a experiência completa.</p>

          <div className="form-grid">
            <label className="label">E-mail</label>
            <input
              className="input"
              type="email"
              value={email}
              onChange={(event: any) => setEmail(event.target.value)}
            />
            <label className="label">Perfil</label>
            <select
              className="select"
              value={role}
              onChange={(event: any) => setRole(event.target.value as 'client' | 'manager')}
            >
              {roles.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <button className="btn btn-primary" type="button" onClick={() => login(email, role)}>
              {buttonLabel}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
