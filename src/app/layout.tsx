import type { Metadata } from 'next';
import './globals.css';
import Footer from './components/Footer';

import { readContent } from '@/lib/admin/content';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const { site: [{ title, description }] } = await readContent();
  return { title: { absolute: title }, description };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
