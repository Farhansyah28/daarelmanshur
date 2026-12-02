/**
 * Client-Side Image Compression & Auto-Resizing Utility
 * Converts uploaded images to lightweight WebP format and caps max dimensions.
 * Reduces 5MB-10MB photos to ~80KB-180KB instantly in the browser.
 */

export async function compressImage(
  file: File, 
  maxWidth = 1200, 
  maxHeight = 1200, 
  quality = 0.82
): Promise<File> {
  if (!file || !file.type.startsWith('image/')) {
    return file;
  }
  
  return new Promise((resolve) => {
    const img = new Image();
    const reader = new FileReader();

    reader.onload = (e) => {
      img.src = e.target?.result as string;
    };

    img.onload = () => {
      let width = img.width;
      let height = img.height;

      // Calculate new dimensions maintaining aspect ratio
      if (width > maxWidth || height > maxHeight) {
        if (width / height > maxWidth / maxHeight) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        } else {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(file);

      // Draw and scale image
      ctx.drawImage(img, 0, 0, width, height);

      // Export to WebP format for optimal compression ratio
      canvas.toBlob(
        (blob) => {
          if (!blob) return resolve(file);
          
          const newFileName = file.name.replace(/\.[^/.]+$/, '') + '.webp';
          const compressedFile = new File(
            [blob],
            newFileName,
            { type: 'image/webp', lastModified: Date.now() }
          );
          
          resolve(compressedFile);
        },
        'image/webp',
        quality
      );
    };

    img.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}
