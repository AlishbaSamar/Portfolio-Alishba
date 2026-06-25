import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Alishba Samar • Portfolio',
  description: 'Portfolio website for Alishba Samar — Full Stack & MERN Stack Engineer',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
