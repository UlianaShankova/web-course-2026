import Database from 'better-sqlite3';
import path from 'path';

// Создаем подключение к базе данных в корне проекта
const dbPath = process.env.NODE_ENV === 'production' ? '/tmp/data.db' : path.join(process.cwd(), 'data.db');
const db = new Database(dbPath);

// Создаем таблицы
db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('income', 'expense'))
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    amount REAL NOT NULL,
    currency TEXT DEFAULT 'BYN',
    category_id INTEGER NOT NULL,
    date TEXT NOT NULL,
    comment TEXT,
    FOREIGN KEY (category_id) REFERENCES categories(id)
  );
`);

// Добавляем стартовые категории, если их нет
const count = db.prepare('SELECT COUNT(*) as count FROM categories').get().count;
if (count === 0) {
  const insert = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)');
  insert.run('Зарплата', 'income');
  insert.run('Еда', 'expense');
  insert.run('Транспорт', 'expense');
  insert.run('Развлечения', 'expense');
}

export default db;

