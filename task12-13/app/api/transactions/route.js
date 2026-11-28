import db from '@/lib/db';
import { NextResponse } from 'next/server';

// GET /api/transactions (с фильтрами)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    let sql = `
      SELECT transactions.*, categories.name as category_name, categories.type as category_type
      FROM transactions
      JOIN categories ON transactions.category_id = categories.id
      WHERE 1=1
    `;
    const params = [];

    if (type) {
      sql += ' AND categories.type = ?';
      params.push(type);
    }

    const transactions = db.prepare(sql).all(...params);
    return NextResponse.json(transactions);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/transactions
export async function POST(request) {
  try {
    const body = await request.json();
    const result = db.prepare('INSERT INTO transactions (amount, currency, category_id, date, comment) VALUES (?, ?, ?, ?, ?)').run(
      body.amount, body.currency || 'BYN', body.category_id, body.date, body.comment || null
    );
    return NextResponse.json({ id: result.lastInsertRowid, ...body }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

