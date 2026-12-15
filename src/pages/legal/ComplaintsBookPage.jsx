// src/pages/legal/ComplaintsBookPage.jsx
import { useState } from "react";
import { BookOpenCheck, CheckCircle2, Loader2, Printer } from "lucide-react";
import toast from "react-hot-toast";
import LegalLayout from "./LegalLayout";
import Input from "../../components/UI/Input";
import Button from "../../components/UI/Button";
import { useStoreSettings } from "../../hooks/useStoreSettings";
import { submitComplaint } from "../../hooks/useComplaints";

const initialForm = {
  type: "Reclamo",
  doc_type: "DNI",
  doc_number: "",
  full_name: "",
  email: "",
  phone: "",
  address: "",
  is_minor: false,
  guardian_name: "",
  guardian_doc: "",
  item_type: "Producto",
  item_description: "",
  claimed_amount: "",
  detail: "",
  consumer_request: "",
};

export default function ComplaintsBookPage() {
  const { settings } = useStoreSettings();
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.doc_number.trim() ||
      !form.full_name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.address.trim() ||
      !form.item_description.trim() ||
      !form.detail.trim() ||
      !form.consumer_request.trim()
    ) {
      toast.error("Por favor completa todos los campos obligatorios");
      return;
    }

    if (
      form.is_minor &&
      (!form.guardian_name.trim() || !form.guardian_doc.trim())
    ) {
      toast.error(
        "Por ser menor de edad, debes ingresar los datos del padre, madre o apoderado",
      );
      return;
    }

    setSubmitting(true);
    const { data, error } = await submitComplaint(form);
    setSubmitting(false);

    if (error || !data?.complaint_code) {
      toast.error(
        error?.message || "No se pudo registrar tu hoja de reclamación",
      );
      return;
    }

    setReceipt({
      ...form,
      complaint_code: data.complaint_code,
      created_at: data.created_at,
    });
    toast.success("Hoja de Reclamación registrada correctamente");
  };

  const handleReset = () => {
    setForm(initialForm);
    setReceipt(null);
  };

  if (receipt) {
    return (
      <LegalLayout
        title="Libro de Reclamaciones Virtual"
        subtitle="Constancia de registro conforme al Reglamento de INDECOPI (D.S. N° 011-2011-PCM)"
        icon={BookOpenCheck}
      >
        <div className="bg-green-50/80 border-2 border-green-200 rounded-3xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-green-200 pb-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-500 flex-shrink-0" size={32} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-green-600">
                  Registro Exitoso
                </p>
                <h2 className="text-xl font-bold text-pauBrown">
                  Código: {receipt.complaint_code}
                </h2>
              </div>
            </div>
            <span className="text-xs bg-white border border-green-200 text-pauBrown px-3 py-1.5 rounded-full font-semibold w-fit">
              Fecha:{" "}
              {new Date(receipt.created_at).toLocaleString("es-PE", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-white/80 p-4 rounded-2xl border border-green-100">
            <p>
              <strong>Tipo:</strong> {receipt.type}
            </p>
            <p>
              <strong>Bien contratado:</strong> {receipt.item_type}
            </p>
            <p>
              <strong>Consumidor:</strong> {receipt.full_name}
            </p>
            <p>
              <strong>Documento:</strong> {receipt.doc_type}{" "}
              {receipt.doc_number}
            </p>
            <p>
              <strong>Correo:</strong> {receipt.email}
            </p>
            <p>
              <strong>Teléfono:</strong> {receipt.phone}
            </p>
            <p className="sm:col-span-2">
              <strong>Descripción del bien:</strong> {receipt.item_description}
            </p>
            <p className="sm:col-span-2">
              <strong>Detalle:</strong> {receipt.detail}
            </p>
            <p className="sm:col-span-2">
              <strong>Pedido del consumidor:</strong>{" "}
              {receipt.consumer_request}
            </p>
          </div>

          <p className="text-xs text-pauBrown/75">
            El proveedor cuenta con un plazo máximo de quince (15) días hábiles
            improrrogables para dar respuesta a su {receipt.type.toLowerCase()},
            la cual será enviada al correo electrónico registrado (
            {receipt.email}).
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-2"
            >
              <Printer size={18} /> Imprimir constancia
            </Button>
            <Button type="button" variant="secondary" onClick={handleReset}>
              Registrar otra hoja
            </Button>
          </div>
        </div>
      </LegalLayout>
    );
  }

  return (
    <LegalLayout
      title="Libro de Reclamaciones Virtual"
      subtitle={`Conforme al D.S. N° 011-2011-PCM y Ley N° 29571 — ${settings.brand_name}`}
      icon={BookOpenCheck}
    >
      <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 text-xs md:text-sm text-pauBrown/85 space-y-1">
        <p>
          <strong>Reclamo:</strong> Disconformidad relacionada a los productos o
          servicios.
        </p>
        <p>
          <strong>Queja:</strong> Disconformidad no relacionada a los productos
          o servicios; o malestar o descontento respecto a la atención al
          público.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Tipo de registro */}
        <div>
          <label className="block text-sm font-bold text-pauBrown mb-2">
            1. Tipo de Registro *
          </label>
          <div className="grid grid-cols-2 gap-3">
            {["Reclamo", "Queja"].map((tipo) => (
              <button
                key={tipo}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, type: tipo }))}
                className={`py-3 px-4 rounded-2xl font-bold text-sm border-2 transition-all ${
                  form.type === tipo
                    ? "bg-pink-400 text-white border-pink-500 shadow-md"
                    : "bg-white border-pink-100 text-pauBrown hover:border-pink-300"
                }`}
              >
                {tipo}
              </button>
            ))}
          </div>
        </div>

        {/* Identificación del consumidor */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-pink-500">
            2. Identificación del Consumidor
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-pauBrown mb-2">
                Tipo de documento *
              </label>
              <select
                name="doc_type"
                value={form.doc_type}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:outline-none bg-white/80"
              >
                <option value="DNI">DNI</option>
                <option value="CE">Carnet de Extranjería</option>
                <option value="Pasaporte">Pasaporte</option>
                <option value="RUC">RUC</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <Input
                label="Número de documento *"
                name="doc_number"
                value={form.doc_number}
                onChange={handleChange}
                placeholder="Ej: 12345678"
                required
              />
            </div>
          </div>

          <Input
            label="Nombres y apellidos / Razón social *"
            name="full_name"
            value={form.full_name}
            onChange={handleChange}
            placeholder="Ingresa tu nombre completo"
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Correo electrónico *"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="tucorreo@ejemplo.com"
              required
            />
            <Input
              label="Teléfono / Celular *"
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Ej: 999 888 777"
              required
            />
          </div>

          <Input
            label="Domicilio *"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Dirección, distrito y ciudad"
            required
          />

          {/* Menor de edad */}
          <div className="bg-pink-50/60 p-4 rounded-2xl border border-pink-100 space-y-3">
            <label className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-pauBrown">
              <input
                type="checkbox"
                name="is_minor"
                checked={form.is_minor}
                onChange={handleChange}
                className="accent-pink-400 w-4 h-4"
              />
              El consumidor es menor de edad
            </label>

            {form.is_minor && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-pink-100">
                <Input
                  label="Nombre del padre, madre o apoderado *"
                  name="guardian_name"
                  value={form.guardian_name}
                  onChange={handleChange}
                  placeholder="Nombre completo del representante"
                  required={form.is_minor}
                />
                <Input
                  label="DNI / Documento del apoderado *"
                  name="guardian_doc"
                  value={form.guardian_doc}
                  onChange={handleChange}
                  placeholder="Número de documento"
                  required={form.is_minor}
                />
              </div>
            )}
          </div>
        </div>

        {/* Identificación del bien contratado */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-pink-500">
            3. Identificación del Bien Contratado
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-pauBrown mb-2">
                Tipo *
              </label>
              <select
                name="item_type"
                value={form.item_type}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:outline-none bg-white/80"
              >
                <option value="Producto">Producto</option>
                <option value="Servicio">Servicio</option>
              </select>
            </div>
            <Input
              label="Monto reclamado S/ (opcional)"
              type="number"
              step="0.01"
              min="0"
              name="claimed_amount"
              value={form.claimed_amount}
              onChange={handleChange}
              placeholder="0.00"
            />
          </div>

          <Input
            label="Descripción del producto o servicio *"
            name="item_description"
            value={form.item_description}
            onChange={handleChange}
            placeholder="Ej: Amigurumi conejito tejido a crochet"
            required
          />
        </div>

        {/* Detalle de la reclamación */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-pink-500">
            4. Detalle de la Reclamación y Pedido
          </h2>

          <div>
            <label className="block text-sm font-semibold text-pauBrown mb-2">
              Detalle del reclamo o queja *
            </label>
            <textarea
              name="detail"
              value={form.detail}
              onChange={handleChange}
              rows={4}
              required
              placeholder="Describe claramente los hechos ocurridos..."
              className="w-full px-4 py-2.5 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:outline-none bg-white/80 resize-y"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-pauBrown mb-2">
              Pedido del consumidor *
            </label>
            <textarea
              name="consumer_request"
              value={form.consumer_request}
              onChange={handleChange}
              rows={3}
              required
              placeholder="Indica qué solución o respuesta solicitas..."
              className="w-full px-4 py-2.5 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:outline-none bg-white/80 resize-y"
            />
          </div>
        </div>

        <p className="text-xs text-pauBrown/65">
          La formulación del reclamo no impide acudir a otras vías de solución de
          controversias ni es requisito previo para interponer una denuncia ante
          el INDECOPI. El proveedor debe dar respuesta al reclamo en un plazo no
          mayor a quince (15) días hábiles improrrogables.
        </p>

        <Button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 text-base flex items-center justify-center gap-2"
        >
          {submitting ? (
            <>
              <Loader2 className="animate-spin" size={20} /> Registrando hoja...
            </>
          ) : (
            "Enviar Hoja de Reclamación"
          )}
        </Button>
      </form>
    </LegalLayout>
  );
}
