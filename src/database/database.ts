import { open } from 'react-native-nitro-sqlite';

const db = open({ name: 'fashion_catalog.sqlite' });

let initializationPromise: Promise<void> | null = null;

export async function initializeDatabase() {
  if (initializationPromise) {
    return initializationPromise;
  }

  initializationPromise = (async () => {
    await db.executeAsync(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        price REAL NOT NULL,
        description TEXT,
        category TEXT,
        image_url TEXT,
        local_image_path TEXT,
        updated_at TEXT NOT NULL
      )
    `);
  })();

  try {
    await initializationPromise;
  } catch (error) {
    initializationPromise = null;
    throw error;
  }
}

export default db;
