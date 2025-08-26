
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DreamStay',
  description: 'Hospedagens incríveis — rosa e lilás :)',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
