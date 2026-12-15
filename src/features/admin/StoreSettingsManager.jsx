// src/features/admin/StoreSettingsManager.jsx
import { useEffect, useState } from "react";
import { Save, Loader2, Upload, X, Store, Scale } from "lucide-react";
import toast from "react-hot-toast";
import Input from "../../components/UI/Input";
import Button from "../../components/UI/Button";
import { useStoreSettings } from "../../hooks/useStoreSettings";
import { useImageUpload } from "../../hooks/useImageUpload";

export default function StoreSettingsManager() {
  const { settings, updateSettings } = useStoreSettings();
  const { uploadImage, uploading } = useImageUpload();
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleHeroUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const { publicUrl, error } = await uploadImage(file);
    if (error) {
      toast.error(`Error al subir portada: ${error}`);
    } else {
      setForm((prev) => ({ ...prev, hero_image_url: publicUrl }));
      toast.success("Imagen de portada optimizada a WebP y cargada ⚡");
    }
    e.target.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.brand_name?.trim()) {
      toast.error("El nombre de la marca es obligatorio");
      return;
    }

    setSaving(true);
    const { error } = await updateSettings({
      brand_name: form.brand_name.trim(),
      legal_name: form.legal_name?.trim() || form.brand_name.trim(),
      ruc: form.ruc?.trim() || "",
      fiscal_address: form.fiscal_address?.trim() || "",
      contact_email: form.contact_email?.trim() || "",
      whatsapp_number: form.whatsapp_number?.trim() || "51938278149",
      whatsapp_greeting: form.whatsapp_greeting?.trim() || "",
      business_hours: form.business_hours?.trim() || "",
      coverage_area: form.coverage_area?.trim() || "",
      delivery_times: form.delivery_times?.trim() || "",
      return_policy: form.return_policy?.trim() || "",
      hero_subtitle: form.hero_subtitle?.trim() || "",
      hero_image_url: form.hero_image_url?.trim() || null,
    });
    setSaving(false);

    if (error) {
      toast.error(`Error al guardar: ${error.message}`);
    } else {
      toast.success("Configuración guardada correctamente ✨");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Configuración comercial y portada */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-pink-100 p-6 space-y-5">
        <div className="flex items-center gap-2 border-b border-pink-100 pb-3">
          <Store className="text-pink-400" size={20} />
          <h3 className="text-xl font-bold text-pink-500">
            Tienda, WhatsApp y Portada
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Nombre de la marca *"
            name="brand_name"
            value={form.brand_name || ""}
            onChange={handleChange}
          />
          <Input
            label="Número de WhatsApp (con código país, ej: 51938278149)"
            name="whatsapp_number"
            value={form.whatsapp_number || ""}
            onChange={handleChange}
            placeholder="51938278149"
          />
        </div>

        <Input
          label="Saludo predeterminado del botón flotante de WhatsApp"
          name="whatsapp_greeting"
          value={form.whatsapp_greeting || ""}
          onChange={handleChange}
        />

        <Input
          label="Subtítulo del Hero (Portada principal)"
          name="hero_subtitle"
          value={form.hero_subtitle || ""}
          onChange={handleChange}
        />

        {/* Imagen opcional del Hero */}
        <div>
          <label className="block text-sm font-semibold text-pauBrown mb-2">
            Imagen personalizada del Hero (opcional, reemplaza el logo en la portada)
          </label>
          <div className="flex flex-wrap items-center gap-4">
            {form.hero_image_url && (
              <div className="relative w-32 h-24 rounded-2xl overflow-hidden border-2 border-pink-200">
                <img
                  src={form.hero_image_url}
                  alt="Hero"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, hero_image_url: "" }))
                  }
                  className="absolute top-1 right-1 bg-red-400 hover:bg-red-500 text-white rounded-full p-1 shadow"
                  title="Quitar imagen personalizada"
                >
                  <X size={12} />
                </button>
              </div>
            )}

            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-dashed border-pink-200 text-pink-500 font-semibold text-sm cursor-pointer hover:bg-pink-50 transition-colors">
              {uploading ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <Upload size={18} />
              )}
              <span>
                {uploading ? "Optimizando a WebP..." : "Subir portada (WebP)"}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleHeroUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Horario de atención"
            name="business_hours"
            value={form.business_hours || ""}
            onChange={handleChange}
          />
          <Input
            label="Cobertura de envíos"
            name="coverage_area"
            value={form.coverage_area || ""}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Datos Legales Perú / INDECOPI */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-pink-100 p-6 space-y-5">
        <div className="flex items-center gap-2 border-b border-pink-100 pb-3">
          <Scale className="text-pink-400" size={20} />
          <h3 className="text-xl font-bold text-pink-500">
            Datos Legales y Políticas (Perú / INDECOPI)
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Razón Social o Nombre del Titular"
            name="legal_name"
            value={form.legal_name || ""}
            onChange={handleChange}
          />
          <Input
            label="RUC"
            name="ruc"
            value={form.ruc || ""}
            onChange={handleChange}
            placeholder="Ej: 10XXXXXXXXX o 20XXXXXXXXX"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Domicilio Fiscal"
            name="fiscal_address"
            value={form.fiscal_address || ""}
            onChange={handleChange}
          />
          <Input
            label="Correo de contacto y notificaciones"
            type="email"
            name="contact_email"
            value={form.contact_email || ""}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-pauBrown mb-2">
            Plazos de elaboración y entrega
          </label>
          <textarea
            name="delivery_times"
            value={form.delivery_times || ""}
            onChange={handleChange}
            rows={2}
            className="w-full px-4 py-2.5 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:outline-none bg-white/80 resize-y"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-pauBrown mb-2">
            Política de cambios y devoluciones
          </label>
          <textarea
            name="return_policy"
            value={form.return_policy || ""}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:outline-none bg-white/80 resize-y"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={saving || uploading}
          className="flex items-center gap-2 px-6 py-3"
        >
          {saving ? (
            <Loader2 className="animate-spin" size={18} />
          ) : (
            <Save size={18} />
          )}
          Guardar Configuración
        </Button>
      </div>
    </form>
  );
}
