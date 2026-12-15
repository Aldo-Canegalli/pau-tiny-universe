// src/lib/imageToWebp.js

/**
 * Converts a browser image File to optimized WebP format using Canvas.
 * Preserves SVG files untouched and scales oversized images down to maxDimension.
 */
export async function convertImageToWebp(
  file,
  { maxDimension = 1600, quality = 0.85 } = {},
) {
  if (!file || file.type === "image/svg+xml" || !file.type?.startsWith("image/")) {
    return { file, converted: false };
  }

  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("No se pudo leer la imagen"));
      image.src = objectUrl;
    });

    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;

    if (!width || !height) {
      return { file, converted: false };
    }

    const scale = Math.min(1, maxDimension / Math.max(width, height));
    const targetWidth = Math.max(1, Math.round(width * scale));
    const targetHeight = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return { file, converted: false };
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const blob = await new Promise((resolve) => {
      canvas.toBlob((result) => resolve(result), "image/webp", quality);
    });

    if (!blob || blob.type !== "image/webp") {
      return { file, converted: false };
    }

    const baseName = file.name.replace(/\.[^/.]+$/, "") || "imagen";
    const webpFile = new File([blob], `${baseName}.webp`, {
      type: "image/webp",
      lastModified: Date.now(),
    });

    return { file: webpFile, converted: true };
  } catch {
    return { file, converted: false };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
