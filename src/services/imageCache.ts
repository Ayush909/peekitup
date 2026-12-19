import { fs, config } from 'react-native-blob-util';

const IMAGE_DIRECTORY = `${fs.dirs.DocumentDir}/product-images`;

export async function ensureImageDirectoryExists() {
  const exists = await fs.exists(IMAGE_DIRECTORY);

  // if folder doesn't exists, create the folder
  if (!exists) {
    await fs.mkdir(IMAGE_DIRECTORY);
  }
}

export async function downloadProductImage(
  productId: number,
  imageUrl: string,
) {
  // check if directory exists
  await ensureImageDirectoryExists();

  const imagePath = `${IMAGE_DIRECTORY}/${productId}.jpg`;

  // check if image already exists locally
  const alreadyExists = await fs.exists(imagePath);

  if (alreadyExists) {
    return imagePath;
  }

  const response = await config({
    path: imagePath, // download and store at this path
  }).fetch('GET', imageUrl);

  // if error
  if (!response.info().status.toString().startsWith('2')) {
    await response.flush();
    throw new Error(`Image download failed: HTTP ${response.info().status}`);
  }

  // if success
  return imagePath;
}

export function getLocalImageUri(path: string): string {
  return `file://${path}`;
}
