// src/features/admin/WebpMigratorBanner.jsx
import { useMemo, useState } from "react";
import { Sparkles, Loader2, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";
import Button from "../../components/UI/Button";
import { useImageUpload } from "../../hooks/useImageUpload";

const isWebpUrl = (url) =>
  typeof url === "string" && /\.webp(\?.*)?$/i.test(url.trim());

export default function WebpMigratorBanner({ products = [], onUpdateProduct }) {
  const { uploadImage, deleteImage } = useImageUpload();
  const [migrating, setMigrating] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });

  const pendingProducts = useMemo(() => {
    return products.filter((p) => {
      const urls =
        p.image_urls && p.image_urls.length > 0
          ? p.image_urls
          : p.image_url
            ? [p.image_url]
            : [];
      return urls.some((u) => u && !isWebpUrl(u));
    });
  }, [products]);

  const pendingImageCount = useMemo(() => {
    const urls = new Set();
    pendingProducts.forEach((p) => {
      const list =
        p.image_urls && p.image_urls.length > 0
          ? p.image_urls
          : p.image_url
            ? [p.image_url]
            : [];
      list.forEach((u) => {
        if (u && !isWebpUrl(u)) urls.add(u);
      });
    });
    return urls.size;
  }, [pendingProducts]);

  if (pendingImageCount === 0) return null;

  const handleMigrateAll = async () => {
    setMigrating(true);
    setProgress({ done: 0, total: pendingImageCount });

    const urlMap = new Map();
    let convertedCount = 0;
    let failedCount = 0;

    try {
      for (const product of pendingProducts) {
        const currentUrls =
          product.image_urls && product.image_urls.length > 0
            ? product.image_urls
            : product.image_url
              ? [product.image_url]
              : [];

        const updatedUrls = [];
        let changed = false;

        for (const oldUrl of currentUrls) {
          if (!oldUrl || isWebpUrl(oldUrl)) {
            if (oldUrl) updatedUrls.push(oldUrl);
            continue;
          }

          if (urlMap.has(oldUrl)) {
            updatedUrls.push(urlMap.get(oldUrl));
            changed = true;
            continue;
          }

          try {
            const response = await fetch(oldUrl);
            if (!response.ok) throw new Error("No se pudo descargar la imagen");
            const blob = await response.blob();
            const rawName = oldUrl.split("/").pop()?.split("?")[0] || "imagen.jpg";
            const file = new File([blob], rawName, {
              type: blob.type || "image/jpeg",
            });

            const { publicUrl, error } = await uploadImage(file);
            if (error || !publicUrl) {
              throw new Error(error || "Error al subir WebP");
            }

            urlMap.set(oldUrl, publicUrl);
            updatedUrls.push(publicUrl);
            changed = true;
            convertedCount += 1;
            setProgress((prev) => ({ ...prev, done: prev.done + 1 }));
          } catch {
            failedCount += 1;
            updatedUrls.push(oldUrl);
          }
        }

        if (changed) {
          await onUpdateProduct(product.id, {
            image_url: updatedUrls[0] || null,
            image_urls: updatedUrls,
          });
        }
      }

      // Eliminar archivos antiguos reemplazados
      for (const oldUrl of urlMap.keys()) {
        await deleteImage(oldUrl);
      }

      if (failedCount === 0) {
        toast.success(
          `${convertedCount} ${convertedCount === 1 ? "imagen convertida" : "imágenes convertidas"} a WebP ⚡`,
        );
      } else {
        toast.error(
          `Se convirtieron ${convertedCount} imágenes, pero fallaron ${failedCount}.`,
        );
      }
    } finally {
      setMigrating(false);
    }
  };

  return (
    <div className="mb-6 bg-amber-50/90 border-2 border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-xl bg-amber-100 text-amber-600 flex-shrink-0">
          {migrating ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <Sparkles size={20} />
          )}
        </div>
        <div className="text-sm text-pauBrown">
          <p className="font-bold">
            Hay {pendingImageCount}{" "}
            {pendingImageCount === 1 ? "imagen antigua" : "imágenes antiguas"}{" "}
            (JPG/PNG) sin optimizar a WebP
          </p>
          <p className="text-xs text-pauBrown/70 mt-0.5">
            {migrating
              ? `Convirtiendo y actualizando productos (${progress.done}/${progress.total})...`
              : "Convierte las imágenes ya subidas a formato WebP para acelerar la carga del catálogo."}
          </p>
        </div>
      </div>

      <Button
        type="button"
        onClick={handleMigrateAll}
        disabled={migrating}
        className="flex items-center gap-2 text-xs py-2.5 px-4 flex-shrink-0"
      >
        {migrating ? (
          <>
            <Loader2 className="animate-spin" size={16} /> Optimizando...
          </>
        ) : (
          <>
            <CheckCircle2 size={16} /> Convertir todas a WebP
          </>
        )}
      </Button>
    </div>
  );
}
