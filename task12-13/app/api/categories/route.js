import db from '@/lib/db';
import { NextResponse } from 'next/server';

// GET /api/categories
export async function GET() {
  try {
    const categories = db.prepare('SELECT * FROM categories').all();
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/categories
export async function POST(request) {
  try {
    const body = await request.json();
    const result = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)').run(body.name, body.type);
    return NextResponse.json({ id: result.lastInsertRowid, ...body }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

