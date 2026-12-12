/**
 * Browser-side candidate photo resizing and compression using HTMLCanvasElement.
 * Resizes images to fit within max 400x400 and compresses to JPEG/WebP under ~60 KB
 * so data URLs stay lightweight inside Firestore documents.
 */

export interface CompressedImageResult {
  dataUrl: string;
  sizeKB: number;
  width: number;
  height: number;
}

const MAX_DIMENSION = 400;
const TARGET_MAX_BYTES = 60 * 1024; // ~60 KB

function estimateDataUrlBytes(dataUrl: string): number {
  const base64Part = dataUrl.split(',')[1] || '';
  return Math.ceil((base64Part.length * 3) / 4);
}

function renderToCanvas(
  img: HTMLImageElement,
  maxDim: number
): { canvas: HTMLCanvasElement; width: number; height: number } {
  let { naturalWidth: width, naturalHeight: height } = img;

  if (width > maxDim || height > maxDim) {
    if (width >= height) {
      height = Math.round((height / width) * maxDim);
      width = maxDim;
    } else {
      width = Math.round((width / height) * maxDim);
      height = maxDim;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, width);
  canvas.height = Math.max(1, height);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to initialize canvas 2D context.');
  }

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  return { canvas, width: canvas.width, height: canvas.height };
}

function encodeCanvasUnderLimit(canvas: HTMLCanvasElement): string {
  const formats: Array<'image/webp' | 'image/jpeg'> = ['image/webp', 'image/jpeg'];
  const qualities = [0.85, 0.75, 0.65, 0.55, 0.45, 0.35];

  for (const format of formats) {
    const testUrl = canvas.toDataURL(format, 0.85);
    if (format === 'image/webp' && !testUrl.startsWith('data:image/webp')) {
      continue;
    }

    for (const quality of qualities) {
      const dataUrl = canvas.toDataURL(format, quality);
      if (estimateDataUrlBytes(dataUrl) <= TARGET_MAX_BYTES) {
        return dataUrl;
      }
    }
  }

  return canvas.toDataURL('image/jpeg', 0.35);
}

export function compressCandidatePhoto(file: File): Promise<CompressedImageResult> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (JPEG, PNG, or WebP).'));
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        URL.revokeObjectURL(objectUrl);

        const dimensionsToTry = [MAX_DIMENSION, 320, 240];
        let bestDataUrl = '';
        let bestWidth = MAX_DIMENSION;
        let bestHeight = MAX_DIMENSION;

        for (const dim of dimensionsToTry) {
          const { canvas, width, height } = renderToCanvas(img, dim);
          const encoded = encodeCanvasUnderLimit(canvas);
          bestDataUrl = encoded;
          bestWidth = width;
          bestHeight = height;

          if (estimateDataUrlBytes(encoded) <= TARGET_MAX_BYTES) {
            break;
          }
        }

        const sizeKB = Math.round((estimateDataUrlBytes(bestDataUrl) / 1024) * 10) / 10;
        resolve({
          dataUrl: bestDataUrl,
          sizeKB,
          width: bestWidth,
          height: bestHeight
        });
      } catch (err) {
        reject(err instanceof Error ? err : new Error('Failed to process image.'));
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Failed to load the selected image file.'));
    };

    img.src = objectUrl;
  });
}
