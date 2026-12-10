import type { Metadata } from 'next';
import './globals.css';
import Providers from './providers';
export const metadata: Metadata = { title: 'TripSphere — Find stays that feel like somewhere', description: 'Travel search, hotel inventory and reservation platform' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><Providers>{children}</Providers></body></html>; }
