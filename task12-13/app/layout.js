import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Zen-Money Next',
  description: 'Приложение для финансов',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <nav style={{ padding: '20px', display: 'flex', gap: '20px', backgroundColor: '#242624', borderBottom: '1px solid #333' }}>
          <Link href="/" style={{ color: '#7bc043', fontWeight: 'bold', textDecoration: 'none' }}>Главная</Link>
          <Link href="/add" style={{ color: '#7bc043', fontWeight: 'bold', textDecoration: 'none' }}>Добавить операцию</Link>
        </nav>
        <main style={{ padding: '20px' }}>
          {children}
        </main>
      </body>
    </html>
  );
}