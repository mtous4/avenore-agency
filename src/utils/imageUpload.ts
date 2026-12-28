import { MEDIA_BUCKET, supabase } from '../lib/supabase';

export function compressImageToBlob(
  file: File,
  maxWidth = 1600,
  quality = 0.84
): Promise<{ blob: Blob; ext: string; contentType: string }> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file.'));
      return;
    }

    if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
      const ext = file.type === 'image/svg+xml' ? 'svg' : 'gif';
      resolve({ blob: file, ext, contentType: file.type });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas is not supported in this browser.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const keepAlpha = file.type === 'image/png' || file.type === 'image/webp';
        const outputMime = keepAlpha ? 'image/webp' : 'image/jpeg';
        const ext = keepAlpha ? 'webp' : 'jpg';
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Failed to compress image.'));
              return;
            }
            resolve({ blob, ext, contentType: outputMime });
          },
          outputMime,
          quality
        );
      };
      img.onerror = () => reject(new Error('Could not decode the selected image.'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export async function uploadImageToSupabase(
  file: File,
  folder = 'uploads',
  maxWidth = 1600
): Promise<string> {
  const { blob, ext, contentType } = await compressImageToBlob(file, maxWidth, 0.84);
  if (blob.size > 5 * 1024 * 1024) {
    throw new Error('Image exceeds the 5 MB limit.');
  }

  const safeFolder = folder.replace(/[^a-z0-9/_-]/gi, '');
  const filePath = `${safeFolder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(filePath, blob, {
      contentType,
      cacheControl: '31536000',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(filePath);
  if (!data?.publicUrl) {
    throw new Error('Failed to retrieve public URL for uploaded image.');
  }
  return data.publicUrl;
}
