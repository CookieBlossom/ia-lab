import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CortexCrim — Analítica Criminalística',
  description:
    'Plataforma forense-digital para centralizar, importar y visualizar estadísticas criminalísticas por región, periodo y categoría.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={jakarta.variable}>
      <body className="bg-obsidian text-lavender-pale font-sans antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}