import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import ThemeProvider from '../components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Nova AI',
  description: 'Nova AI chatbot with modern conversation UI, chat history, and AI utilities.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
