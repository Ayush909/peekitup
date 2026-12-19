import { updateProductImagePath } from '../database/productRepository';
import { Product } from '../types/product';
import { downloadProductImage } from './imageCache';

export async function cacheProductImages(products: Product[]): Promise<void> {
  for (const product of products) {
    if (product.localImagePath) {
      continue;
    }

    try {
      const imageLocalPath = await downloadProductImage(
        product.id,
        product.image,
      );

      await updateProductImagePath(product.id, imageLocalPath);
      console.log(`Image cached for product ${product.id}`);
    } catch (err) {
      console.warn(`Unable to cache image for product ${product.id}`, err);
    }
  }
}
