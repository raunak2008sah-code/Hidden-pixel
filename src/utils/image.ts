import { StegError } from '../types/steganography';

export function validateImageFile(file: File): void {
  if (!file.type || !file.type.startsWith('image/')) {
    throw new StegError('INVALID_FILE', 'Choose a valid image file. Hidden Pixel only accepts image MIME types.');
  }
}

export async function loadImageData(file: File): Promise<{ imageData: ImageData; width: number; height: number }> {
  validateImageFile(file);

  const url = URL.createObjectURL(file);
  const image = new Image();
  image.decoding = 'async';

  try {
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error('Image could not be decoded by this browser.'));
      image.src = url;
    });

    if (!image.naturalWidth || !image.naturalHeight) {
      throw new StegError('INVALID_IMAGE', 'The image has invalid dimensions.');
    }

    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext('2d', { willReadFrequently: true });

    if (!context) {
      throw new StegError('INVALID_IMAGE', 'This browser could not create an image processing canvas.');
    }

    context.drawImage(image, 0, 0);
    return {
      imageData: context.getImageData(0, 0, canvas.width, canvas.height),
      width: canvas.width,
      height: canvas.height
    };
  } catch (error) {
    if (error instanceof StegError) {
      throw error;
    }

    throw new StegError(
      'INVALID_IMAGE',
      'This image could not be opened. It may be corrupted or unsupported by your browser.'
    );
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function imageDataToPngBlob(imageData: ImageData): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = imageData.width;
  canvas.height = imageData.height;
  const context = canvas.getContext('2d');

  if (!context) {
    throw new StegError('INVALID_IMAGE', 'This browser could not create the encoded PNG.');
  }

  context.putImageData(imageData, 0, 0);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new StegError('INVALID_IMAGE', 'The encoded image could not be exported.'));
        return;
      }

      resolve(blob);
    }, 'image/png');
  });
}
