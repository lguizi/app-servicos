import * as SQLite from 'expo-sqlite';

let db = null;

export async function getDb() {
  if (!db) {
    db = await SQLite.openDatabaseAsync('app_servicos.db');
    await db.execAsync('PRAGMA journal_mode = WAL;');
  }

  return db;
}

export async function initDatabase() {
  const database = await getDb();

  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS imc_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      peso REAL NOT NULL,
      altura REAL NOT NULL,
      imc REAL NOT NULL,
      classificacao TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY(user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS orders_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      produto TEXT NOT NULL,
      bebida TEXT NOT NULL,
      total REAL NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY(user_id) REFERENCES users(id)
    );
  `);
}

export async function createUser(name, email, password) {
  const database = await getDb();
  const createdAt = new Date().toISOString();

  const result = await database.runAsync(
    'INSERT INTO users (name, email, password, created_at) VALUES (?, ?, ?, ?);',
    name,
    email,
    password,
    createdAt
  );

  return {
    id: result.lastInsertRowId,
    name,
    email,
  };
}

export async function loginUser(email, password) {
  const database = await getDb();

  return database.getFirstAsync(
    'SELECT id, name, email FROM users WHERE email = ? AND password = ?;',
    email,
    password
  );
}

export async function updateUser(id, name, email, password) {
  const database = await getDb();

  await database.runAsync(
    'UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?;',
    name,
    email,
    password,
    id
  );

  return { id, name, email };
}

export async function addImcHistory(userId, peso, altura, imc, classificacao) {
  const database = await getDb();

  await database.runAsync(
    `INSERT INTO imc_history
      (user_id, peso, altura, imc, classificacao, created_at)
      VALUES (?, ?, ?, ?, ?, ?);`,
    userId,
    peso,
    altura,
    imc,
    classificacao,
    new Date().toISOString()
  );
}

export async function listImcHistory(userId) {
  const database = await getDb();

  return database.getAllAsync(
    'SELECT * FROM imc_history WHERE user_id = ? ORDER BY id DESC;',
    userId
  );
}

export async function addOrderHistory(userId, produto, bebida, total) {
  const database = await getDb();

  await database.runAsync(
    `INSERT INTO orders_history
      (user_id, produto, bebida, total, created_at)
      VALUES (?, ?, ?, ?, ?);`,
    userId,
    produto,
    bebida,
    total,
    new Date().toISOString()
  );
}

export async function listOrderHistory(userId) {
  const database = await getDb();

  return database.getAllAsync(
    'SELECT * FROM orders_history WHERE user_id = ? ORDER BY id DESC;',
    userId
  );
}
