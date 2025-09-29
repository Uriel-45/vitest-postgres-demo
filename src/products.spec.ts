import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { pool, getProducts, createProduct } from './products.js';

describe('Products DB integration (real Postgres)', () => {
  beforeAll(async () => {
    // Asegura que la tabla exista y esté limpia antes de los tests
    await pool.query('CREATE TABLE IF NOT EXISTS products (id SERIAL PRIMARY KEY, name TEXT NOT NULL, price NUMERIC NOT NULL)');
    await pool.query('DELETE FROM products');
  });

  afterAll(async () => {
    await pool.end();
  });

  it('createProduct agrega un producto a la base', async () => {
    const prod = await createProduct('Test Product', 10);
    expect(prod).toHaveProperty('id');
    expect(prod.name).toBe('Test Product');
    expect(Number(prod.price)).toBe(10);
  });

  it('getProducts retorna los productos existentes', async () => {
    await createProduct('Second Product', 20);
    const prods = await getProducts();
    expect(prods.length).toBeGreaterThanOrEqual(2);
    expect(prods.some((p: any) => p.name === 'Second Product')).toBe(true);
  });

  it('Los datos guardados tienen formato correcto', async () => {
    const prods = await getProducts();
    for (const prod of prods) {
      expect(typeof prod.id).toBe('number');
      expect(typeof prod.name).toBe('string');
      expect(typeof Number(prod.price)).toBe('number');
    }
  });
});