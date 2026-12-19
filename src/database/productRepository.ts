import db from './database';
import type { Product } from '../types/product';

type ProductRow = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image_url: string;
  local_image_path: string | null;
  updated_at: string;
};

export async function saveProducts(products: Product[]) {
  for (const product of products) {
    await db.executeAsync(
      `INSERT INTO products (
        id,
        title,
        price,
        description,
        category,
        image_url,
        updated_at
      ) VALUES (? , ? , ? , ? , ? , ? , ?)
      ON CONFLICT(id) DO UPDATE SET
        title = excluded.title,
        price = excluded.price,
        description = excluded.description,
        category = excluded.category,
        image_url = excluded.image_url,
        updated_at = excluded.updated_at`,
      [
        product.id,
        product.title,
        product.price,
        product.description,
        product.category,
        product.image,
        new Date().toISOString(),
      ],
    );
  }
}

export async function getProducts(): Promise<Product[]> {
  const { rows } = await db.executeAsync<ProductRow>(
    'SELECT * FROM products ORDER BY id',
  );

  return rows._array.map(row => ({
    id: row.id,
    title: row.title,
    price: row.price,
    description: row.description,
    category: row.category,
    image: row.image_url,
    localImagePath: row.local_image_path,
  }));
}

export async function updateProductImagePath(
  productId: number,
  localImagePath: string,
): Promise<void> {
  await db.executeAsync(
    `UPDATE products
     SET local_image_path = ?
     WHERE id = ?`,
    [localImagePath, productId],
  );
}
