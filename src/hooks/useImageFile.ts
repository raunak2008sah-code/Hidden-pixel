import { useCallback, useEffect, useRef, useState } from 'react';
import { ImageDetails, StegError } from '../types/steganography';
import { loadImageData } from '../utils/image';

interface UseImageFile {
  image: ImageDetails | null;
  isLoading: boolean;
  error: string | null;
  status: string;
  chooseFile: (file: File) => Promise<void>;
  resetImage: () => void;
}

export function useImageFile(): UseImageFile {
  const [image, setImage] = useState<ImageDetails | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState('Waiting for an image');
  const latestPreviewUrl = useRef<string | null>(null);

  const resetImage = useCallback(() => {
    setImage((current) => {
      if (current) {
        URL.revokeObjectURL(current.url);
      }

      latestPreviewUrl.current = null;
      return null;
    });
    setError(null);
    setStatus('Waiting for an image');
  }, []);

  const chooseFile = useCallback(
    async (file: File) => {
      setIsLoading(true);
      setError(null);
      setStatus('Validating image');

      try {
        const result = await loadImageData(file);
        const previewUrl = URL.createObjectURL(file);

        setImage((current) => {
          if (current) {
            URL.revokeObjectURL(current.url);
          }

          latestPreviewUrl.current = previewUrl;
          return {
            file,
            url: previewUrl,
            width: result.width,
            height: result.height,
            size: file.size,
            imageData: result.imageData
          };
        });
        setStatus('Image ready');
      } catch (caught) {
        const message =
          caught instanceof StegError
            ? caught.message
            : 'This image could not be loaded. Try another image file.';
        setError(message);
        setStatus('Image rejected');
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    return () => {
      if (latestPreviewUrl.current) {
        URL.revokeObjectURL(latestPreviewUrl.current);
      }
    };
  }, []);

  return {
    image,
    isLoading,
    error,
    status,
    chooseFile,
    resetImage
  };
}
