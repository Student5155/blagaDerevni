import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Блага деревни — продукты с заботой', description: 'Домашние продукты от проверенных хозяев из Стерлибашевского района с доставкой.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ru"><body>{children}</body></html>; }
