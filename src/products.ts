import { Pool } from 'pg';

export const pool = new Pool({
  user: "testuser",
  host: "localhost",
  database: "testdb",
  password: "testpass",
  port: 5432,
});

export async function getProducts(): Promise<any[]> {
  const res = await pool.query('SELECT * FROM products');
  return res.rows;
}

export async function createProduct(name: string, price: number): Promise<any> {
  const res = await pool.query(
    'INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *',
    [name, price]
  );
  return res.rows[0];
}