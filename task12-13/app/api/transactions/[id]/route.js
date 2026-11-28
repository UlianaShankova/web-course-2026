import db from '@/lib/db';
import { NextResponse } from 'next/server';

// GET /api/transactions/:id
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const transaction = db.prepare(`
      SELECT transactions.*, categories.name as category_name, categories.type as category_type
      FROM transactions
      JOIN categories ON transactions.category_id = categories.id
      WHERE transactions.id = ?
    `).get(id);

    if (!transaction) return NextResponse.json({ error: 'Не найдено' }, { status: 404 });
    return NextResponse.json(transaction);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT /api/transactions/:id
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const existing = db.prepare('SELECT * FROM transactions WHERE id = ?').get(id);
    if (!existing) return NextResponse.json({ error: 'Не найдено' }, { status: 404 });

    db.prepare(`
      UPDATE transactions
      SET amount = COALESCE(?, amount),
          category_id = COALESCE(?, category_id),
          date = COALESCE(?, date),
          comment = COALESCE(?, comment)
      WHERE id = ?
    `).run(body.amount, body.category_id, body.date, body.comment, id);

    return NextResponse.json({ message: 'Обновлено' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE /api/transactions/:id
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const result = db.prepare('DELETE FROM transactions WHERE id = ?').run(id);

    if (result.changes === 0) return NextResponse.json({ error: 'Не найдено' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}