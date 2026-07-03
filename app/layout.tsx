import './globals.css';
import type { Metadata } from 'next';
import { AuthProvider } from '@/components/AuthProvider';

export const metadata: Metadata = {
  title: 'Chimambo SU | Plataforma de Recrutamento e Gestão',
  description: 'Plataforma moderna para gestão de pedidos, recrutamento e relatórios corporativos.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
