'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';

export default function Header() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Início' },
    { href: '/login', label: 'Login' },
  ];

  return (
    <header className="navbar">
      <div className="container">
        <div className="brand">
          <span className="brand-mark">C</span>
          <div>
            <strong>Chimambo SU</strong>
            <div className="small">Soluções Digitais</div>
          </div>
        </div>

        <nav className="nav-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={pathname === link.href ? 'active' : ''}>
              {link.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link href={user.role === 'manager' ? '/manager' : '/dashboard'} className={pathname.includes('/dashboard') ? 'active' : ''}>
                Painel
              </Link>
              <button type="button" className="btn btn-secondary" onClick={logout}>
                Sair
              </button>
            </>
          ) : (
            <Link href="/login" className={pathname === '/login' ? 'active' : ''}>
              Entrar
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
