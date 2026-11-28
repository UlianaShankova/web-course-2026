"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TransactionDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/transactions/${id}`)
      .then(res => res.json())
      .then(data => {
        setTransaction(data);
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Вы уверены, что хотите удалить эту операцию?')) return;

    const res = await fetch(`/api/transactions/${id}`, { method: 'DELETE' });
    if (res.ok) {
      router.push('/');
    } else {
      alert('Ошибка при удалении');
    }
  };

  if (loading) return <p>Загрузка...</p>;
  if (transaction.error) return <p style={{color: 'red'}}>Ошибка: {transaction.error}</p>;

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', backgroundColor: '#242624', padding: '30px', borderRadius: '10px', color: 'white' }}>
      <h1>Детали операции</h1>
      <hr style={{ borderColor: '#444', margin: '20px 0' }} />
      <p><strong>Сумма:</strong> <span style={{ color: transaction.category_type === 'income' ? 'lightgreen' : 'lightcoral' }}>{transaction.amount} {transaction.currency}</span></p>
      <p><strong>Категория:</strong> {transaction.category_name}</p>
      <p><strong>Дата:</strong> {transaction.date}</p>
      <p><strong>Комментарий:</strong> {transaction.comment || 'Нет'}</p>

      <br />
      <button onClick={handleDelete} style={{ backgroundColor: '#e74c3c', color: 'white', padding: '10px', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '15px' }}>
        Удалить операцию
      </button>
      <Link href="/" style={{ color: '#7bc043', textDecoration: 'none' }}>← Назад на главную</Link>
    </div>
  );
}