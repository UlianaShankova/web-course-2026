"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetch('/api/transactions')
      .then(res => res.json())
      .then(data => setTransactions(data));
  }, []);

  return (
    <div>
      <h1>История операций</h1>
      {transactions.length === 0 ? (
        <p>Пока нет операций. Добавьте первую!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {transactions.map(t => (
            <li key={t.id} style={{ borderBottom: '1px solid #333', padding: '10px 0' }}>
              <span style={{ color: t.category_type === 'income' ? 'green' : 'red', marginRight: '10px' }}>
                {t.category_type === 'income' ? '+' : '-'}{t.amount} {t.currency}
              </span>
              <span style={{ fontWeight: 'bold' }}>{t.category_name}</span>
              <span style={{ color: '#888', marginLeft: '10px' }}>({t.date})</span>

              <Link href={`/transaction/${t.id}`} style={{ marginLeft: '15px', color: '#7bc043' }}>
                Подробнее
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}