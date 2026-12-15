// src/features/admin/ProductFormModal.jsx
import { useState, useEffect } from "react";
import { Upload, Loader2, X, Images, Star } from "lucide-react";
import Modal from "../../components/UI/Modal";
import Input from "../../components/UI/Input";
import Button from "../../components/UI/Button";
import { useImageUpload } from "../../hooks/useImageUpload";
import toast from "react-hot-toast";

const initialForm = {
  nombre: "",
  descripcion: "",
  precio: "",
  categoria_id: "",
  personalizable: false,
  opciones_personalizacion: [],
  medidas: "",
  hilo: "",
  tiempo_estimado: "",
  image_url: "",
  image_urls: [],
};

export default function ProductFormModal({
  isOpen,
  onClose,
  onSave,
  product,
  categories,
}) {
  const [form, setForm] = useState(initialForm);
  const [colorInput, setColorInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const { uploadImage, uploading } = useImageUpload();

  useEffect(() => {
    if (product) {
      // 🔑 Compatibilidad con productos antiguos que solo tienen image_url
      const urls =
        product.image_urls && product.image_urls.length > 0
          ? product.image_urls
          : product.image_url
            ? [product.image_url]
            : [];

      setForm({
        nombre: product.nombre || "",
        descripcion: product.descripcion || "",
        precio: product.precio || "",
        categoria_id: product.categoria_id || "",
        personalizable: product.personalizable || false,
        opciones_personalizacion: product.opciones_personalizacion || [],
        medidas: product.medidas || "",
        hilo: product.hilo || "",
        tiempo_estimado: product.tiempo_estimado || "",
        image_url: product.image_url || "",
        image_urls: urls,
      });
    } else {
      setForm(initialForm);
    }
    setFormError("");
    setColorInput("");
  }, [product, isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddOption = () => {
    if (
      colorInput.trim() &&
      !form.opciones_personalizacion.includes(colorInput.trim())
    ) {
      setForm((prev) => ({
        ...prev,
        opciones_personalizacion: [
          ...prev.opciones_personalizacion,
          colorInput.trim(),
        ],
      }));
      setColorInput("");
    }
  };

  const handleRemoveOption = (opcion) => {
    setForm((prev) => ({
      ...prev,
      opciones_personalizacion: prev.opciones_personalizacion.filter(
        (o) => o !== opcion,
      ),
    }));
  };

  // 🔑 Subida de MÚLTIPLES imágenes con conversión automática a WebP
  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    let uploadedCount = 0;
    let convertedCount = 0;

    for (const file of files) {
      const { publicUrl, error, wasConverted } = await uploadImage(file);
      if (error) {
        toast.error(`Error al subir ${file.name}`);
      } else {
        uploadedCount += 1;
        if (wasConverted) convertedCount += 1;
        setForm((prev) => {
          const newUrls = [...(prev.image_urls || []), publicUrl];
          return {
            ...prev,
            image_urls: newUrls,
            // La primera imagen siempre es la portada
            image_url: prev.image_url || publicUrl,
          };
        });
      }
    }

    if (uploadedCount > 0) {
      const webpSuffix =
        convertedCount > 0 ? " optimizadas a WebP ⚡" : "";
      toast.success(
        `${uploadedCount} ${uploadedCount === 1 ? "imagen subida" : "imágenes subidas"}${webpSuffix} 📸`,
      );
    }
    // Limpiar el input para permitir subir la misma imagen de nuevo
    e.target.value = "";
  };

  // 🔑 Eliminar una imagen específica
  const handleRemoveImage = (url) => {
    setForm((prev) => {
      const newUrls = (prev.image_urls || []).filter((u) => u !== url);
      return {
        ...prev,
        image_urls: newUrls,
        // Si eliminamos la portada, la nueva primera pasa a serlo
        image_url: newUrls[0] || "",
      };
    });
  };

  // 🔑 Marcar una imagen como portada
  const handleSetAsCover = (url) => {
    setForm((prev) => {
      const newUrls = [
        url,
        ...(prev.image_urls || []).filter((u) => u !== url),
      ];
      return {
        ...prev,
        image_urls: newUrls,
        image_url: url,
      };
    });
    toast.success("Portada actualizada ⭐");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nombre.trim()) {
      toast.error("El nombre es obligatorio");
      return setFormError("El nombre es obligatorio");
    }
    if (!form.categoria_id) {
      toast.error("Debes seleccionar una categoría");
      return setFormError("Debes seleccionar una categoría");
    }

    setSaving(true);
    setFormError("");

    const payload = {
      nombre: form.nombre.trim(),
      descripcion: form.descripcion?.trim() || null,
      precio: form.precio ? parseFloat(form.precio) : null,
      categoria_id: form.categoria_id || null,
      personalizable: form.personalizable || false,
      opciones_personalizacion: Array.isArray(form.opciones_personalizacion)
        ? form.opciones_personalizacion
        : [],
      medidas: form.medidas?.trim() || null,
      hilo: form.hilo?.trim() || null,
      tiempo_estimado: form.tiempo_estimado?.trim() || null,
      image_url: form.image_urls?.[0] || null,
      image_urls: Array.isArray(form.image_urls) ? form.image_urls : [],
    };

    const { error } = await onSave(payload);
    setSaving(false);

    if (error) {
      setFormError(error.message);
    } else {
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={product ? "Editar Producto" : "Nuevo Producto"}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {formError && (
          <div className="bg-red-50 text-red-500 text-sm p-3 rounded-xl border border-red-100">
            {formError}
          </div>
        )}

        {/* ========== GALERÍA DE IMÁGENES ========== */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-semibold text-pauBrown">
              Imágenes del producto
              <span className="text-xs text-pauBrown/50 ml-2 font-normal">
                (Se convierten automáticamente a WebP. La primera es la portada)
              </span>
            </label>
            {form.image_urls.length > 0 && (
              <span className="text-xs bg-pink-100 text-pink-500 px-2 py-1 rounded-full font-bold flex items-center gap-1">
                <Images size={12} />
                {form.image_urls.length}
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {/* Imágenes subidas */}
            {form.image_urls.map((url, index) => (
              <div
                key={url}
                className="relative aspect-square rounded-2xl overflow-hidden border-2 border-pink-200 group"
              >
                <img
                  src={url}
                  alt={`Imagen ${index + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Badge de "Portada" */}
                {index === 0 && (
                  <span className="absolute top-1 left-1 bg-pink-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                    Portada
                  </span>
                )}

                {/* Botones de acción al hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100">
                  {/* Marcar como portada (si no es la primera) */}
                  {index !== 0 && (
                    <button
                      type="button"
                      onClick={() => handleSetAsCover(url)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white rounded-full p-1.5 transition-colors shadow-md"
                      title="Marcar como portada"
                    >
                      <Star size={14} fill="currentColor" />
                    </button>
                  )}

                  {/* Eliminar */}
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(url)}
                    className="bg-red-400 hover:bg-red-500 text-white rounded-full p-1.5 transition-colors shadow-md"
                    title="Eliminar imagen"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            ))}

            {/* Botón para añadir más imágenes */}
            <label className="aspect-square rounded-2xl border-2 border-dashed border-pink-200 flex flex-col items-center justify-center cursor-pointer hover:bg-pink-50 transition-colors text-pink-400">
              {uploading ? (
                <Loader2 className="animate-spin" size={24} />
              ) : (
                <>
                  <Upload size={20} />
                  <span className="text-xs mt-1 font-semibold">Añadir</span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                disabled={uploading}
                multiple
              />
            </label>
          </div>

          {form.image_urls.length > 1 && (
            <p className="text-xs text-pauBrown/50 mt-2 italic">
              💡 Puedes marcar cualquier imagen como portada con el ícono ⭐
            </p>
          )}
        </div>

        {/* ========== RESTO DEL FORMULARIO ========== */}
        <Input
          label="Nombre *"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Ej: Amigurumi Conejito"
        />

        <div>
          <label className="block text-sm font-semibold text-pauBrown mb-2">
            Descripción
          </label>
          <textarea
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:outline-none bg-white/80 resize-none"
            placeholder="Describe tu producto..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="min-w-0">
            <label className="block text-sm font-semibold text-pauBrown mb-2">
              Categoría *
            </label>
            <select
              name="categoria_id"
              value={form.categoria_id}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:outline-none bg-white/80"
            >
              <option value="">Selecciona una categoría</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label className="block text-sm font-semibold text-pauBrown mb-2">
              Precio (opcional)
            </label>
            <div className="relative w-full">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-400 font-bold text-sm pointer-events-none">
                S/
              </span>
              <input
                type="number"
                step="0.01"
                name="precio"
                value={form.precio}
                onChange={handleChange}
                placeholder="0.00"
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:outline-none bg-white/80 transition-colors"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="min-w-0">
            <Input
              label="Medidas"
              name="medidas"
              value={form.medidas}
              onChange={handleChange}
              placeholder="Ej: 15 cm"
            />
          </div>
          <div className="min-w-0">
            <Input
              label="Tipo de hilo"
              name="hilo"
              value={form.hilo}
              onChange={handleChange}
              placeholder="Ej: Algodón"
            />
          </div>
          <div className="min-w-0">
            <Input
              label="Tiempo estimado"
              name="tiempo_estimado"
              value={form.tiempo_estimado}
              onChange={handleChange}
              placeholder="Ej: 1 semana"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 bg-pink-50/50 p-3 rounded-xl">
          <input
            type="checkbox"
            name="personalizable"
            checked={form.personalizable}
            onChange={handleChange}
            id="personalizable"
            className="accent-pink-400 w-5 h-5"
          />
          <label
            htmlFor="personalizable"
            className="text-sm font-semibold cursor-pointer"
          >
            Este producto es personalizable (permite elegir opciones)
          </label>
        </div>

        {form.personalizable && (
          <div className="bg-pink-50/50 p-4 rounded-xl">
            <label className="block text-sm font-semibold text-pauBrown mb-2">
              Opciones de personalización
            </label>
            <p className="text-xs text-pauBrown/50 mb-3 italic">
              Ej: colores, tamaños, detalles especiales...
            </p>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={colorInput}
                onChange={(e) => setColorInput(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && (e.preventDefault(), handleAddOption())
                }
                placeholder="Ej: Rosa Pastel"
                className="flex-1 px-3 py-2 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:outline-none bg-white/80"
              />
              <Button
                type="button"
                variant="secondary"
                onClick={handleAddOption}
              >
                Añadir
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {form.opciones_personalizacion.map((opcion) => (
                <span
                  key={opcion}
                  className="bg-white border border-pink-200 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-2"
                >
                  {opcion}
                  <button
                    type="button"
                    onClick={() => handleRemoveOption(opcion)}
                    className="text-red-400 hover:text-red-600"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-4 border-t border-pink-100">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            disabled={saving || uploading}
            className="flex-1 flex items-center justify-center gap-2"
          >
            {saving ? (
              <Loader2 className="animate-spin" size={18} />
            ) : product ? (
              "Actualizar"
            ) : (
              "Crear"
            )}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
