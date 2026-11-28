"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AddTransaction() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    amount: '',
    category_id: '',
    date: new Date().toISOString().split('T')[0],
    comment: '',
    currency: 'BYN'
  });

  useEffect(() => {
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('/api/transactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData, amount: parseFloat(formData.amount) })
    });
    router.push('/');
  };

  return (
    <div>
      <h1>Добавить операцию</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px' }}>
        <input type="number" placeholder="Сумма" step="0.01" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} required />
        <select value={formData.category_id} onChange={e => setFormData({...formData, category_id: e.target.value})} required>
          <option value="">Выберите категорию</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} required />
        <input type="text" placeholder="Комментарий" value={formData.comment} onChange={e => setFormData({...formData, comment: e.target.value})} />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#7bc043', border: 'none', color: 'white', cursor: 'pointer' }}>
          Добавить
        </button>
      </form>
    </div>
  );
}

