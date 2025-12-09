import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'JobPilot AI',
  description: 'Tu copiloto de IA para conseguir tu próximo trabajo tech',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <nav className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-blue-600">JobPilot AI</Link>
            <div className="flex gap-6">
              <Link href="/dashboard" className="hover:text-blue-600">Dashboard</Link>
              <Link href="/jobs" className="hover:text-blue-600">Ofertas</Link>
              <Link href="/applications" className="hover:text-blue-600">Postulaciones</Link>
              <Link href="/settings" className="hover:text-blue-600">Settings</Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
