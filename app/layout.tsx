import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sprint 12 Design System',
  description: 'Component-driven development starter with Storybook.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
