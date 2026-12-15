// src/features/admin/ComplaintsManager.jsx
import { useState } from "react";
import { BookOpenCheck, Loader2, Eye, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";
import Modal from "../../components/UI/Modal";
import Button from "../../components/UI/Button";

const STATUS_FILTERS = ["Todos", "Pendiente", "En Proceso", "Respondido", "Cerrado"];

const STATUS_BADGE = {
  Pendiente: "bg-amber-100 text-amber-700 border-amber-200",
  "En Proceso": "bg-blue-100 text-blue-700 border-blue-200",
  Respondido: "bg-green-100 text-green-700 border-green-200",
  Cerrado: "bg-gray-100 text-gray-600 border-gray-200",
};

export default function ComplaintsManager({
  complaints = [],
  loading = false,
  onUpdate,
}) {
  const [filter, setFilter] = useState("Todos");
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState("Pendiente");
  const [adminResponse, setAdminResponse] = useState("");
  const [saving, setSaving] = useState(false);

  const filtered =
    filter === "Todos"
      ? complaints
      : complaints.filter((c) => c.status === filter);

  const openDetail = (complaint) => {
    setSelected(complaint);
    setStatus(complaint.status || "Pendiente");
    setAdminResponse(complaint.admin_response || "");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!selected) return;

    setSaving(true);
    const { error } = await onUpdate(selected.id, {
      status,
      admin_response: adminResponse,
    });
    setSaving(false);

    if (error) {
      toast.error(`Error al actualizar: ${error.message}`);
      return;
    }

    toast.success("Hoja de reclamación actualizada ✅");
    setSelected(null);
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-pink-100 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <BookOpenCheck className="text-pink-400" size={22} />
          <h3 className="text-xl font-bold text-pink-500">
            Libro de Reclamaciones ({complaints.length})
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                filter === item
                  ? "bg-pink-400 text-white border-pink-500 shadow-sm"
                  : "bg-white text-pauBrown border-pink-100 hover:bg-pink-50"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="animate-spin text-pink-400" size={36} />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 bg-pink-50/40 rounded-2xl border border-dashed border-pink-200 text-sm text-pauBrown/60">
          No hay registros en el estado seleccionado.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((c) => (
            <div
              key={c.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-pink-50/40 hover:bg-pink-50/80 p-4 rounded-2xl border border-pink-100 transition-colors"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-sm text-pink-500">
                    {c.complaint_code}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border border-pink-200 text-pauBrown">
                    {c.type}
                  </span>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                      STATUS_BADGE[c.status] || STATUS_BADGE.Pendiente
                    }`}
                  >
                    {c.status}
                  </span>
                  <span className="text-xs text-pauBrown/55">
                    {new Date(c.created_at).toLocaleDateString("es-PE")}
                  </span>
                </div>

                <p className="font-semibold text-sm text-pauBrown truncate">
                  {c.full_name} — {c.doc_type} {c.doc_number}
                </p>
                <p className="text-xs text-pauBrown/70 line-clamp-1">
                  {c.item_type}: {c.item_description}
                </p>
              </div>

              <Button
                type="button"
                variant="secondary"
                onClick={() => openDetail(c)}
                className="flex items-center gap-1.5 text-xs py-2 px-4 flex-shrink-0"
              >
                <Eye size={14} /> Revisar / Responder
              </Button>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected ? `Hoja ${selected.complaint_code}` : "Detalle"}
        maxWidth="max-w-2xl"
      >
        {selected && (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-pink-50/50 p-4 rounded-2xl border border-pink-100 text-sm">
              <p>
                <strong>Tipo:</strong> {selected.type}
              </p>
              <p>
                <strong>Fecha:</strong>{" "}
                {new Date(selected.created_at).toLocaleString("es-PE")}
              </p>
              <p>
                <strong>Consumidor:</strong> {selected.full_name}
              </p>
              <p>
                <strong>Documento:</strong> {selected.doc_type}{" "}
                {selected.doc_number}
              </p>
              <p>
                <strong>Correo:</strong> {selected.email}
              </p>
              <p>
                <strong>Teléfono:</strong> {selected.phone}
              </p>
              <p className="sm:col-span-2">
                <strong>Domicilio:</strong> {selected.address}
              </p>
              {selected.is_minor && (
                <>
                  <p>
                    <strong>Apoderado:</strong> {selected.guardian_name}
                  </p>
                  <p>
                    <strong>Doc. Apoderado:</strong> {selected.guardian_doc}
                  </p>
                </>
              )}
              <p>
                <strong>Bien:</strong> {selected.item_type}
              </p>
              {selected.claimed_amount != null && (
                <p>
                  <strong>Monto reclamado:</strong> S/{" "}
                  {Number(selected.claimed_amount).toFixed(2)}
                </p>
              )}
              <p className="sm:col-span-2">
                <strong>Descripción del bien:</strong>{" "}
                {selected.item_description}
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="bg-white p-4 rounded-2xl border border-pink-100">
                <p className="font-bold text-pink-500 mb-1">
                  Detalle del consumidor:
                </p>
                <p className="text-pauBrown/85 whitespace-pre-line">
                  {selected.detail}
                </p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-pink-100">
                <p className="font-bold text-pink-500 mb-1">
                  Pedido del consumidor:
                </p>
                <p className="text-pauBrown/85 whitespace-pre-line">
                  {selected.consumer_request}
                </p>
              </div>
            </div>

            <div className="border-t border-pink-100 pt-4 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-pauBrown mb-2">
                  Estado
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:outline-none bg-white/80"
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="En Proceso">En Proceso</option>
                  <option value="Respondido">Respondido</option>
                  <option value="Cerrado">Cerrado</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-pauBrown mb-2">
                  Respuesta / Acciones adoptadas
                </label>
                <textarea
                  value={adminResponse}
                  onChange={(e) => setAdminResponse(e.target.value)}
                  rows={4}
                  placeholder="Redacta la respuesta formal que será comunicada al consumidor..."
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:outline-none bg-white/80 resize-y"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setSelected(null)}
                  className="flex-1"
                >
                  Cerrar
                </Button>
                <Button
                  type="submit"
                  disabled={saving}
                  className="flex-1 flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <Loader2 className="animate-spin" size={18} />
                  ) : (
                    <CheckCircle2 size={18} />
                  )}
                  Guardar Respuesta
                </Button>
              </div>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
