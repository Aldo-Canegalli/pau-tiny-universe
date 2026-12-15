// src/pages/legal/LegalLayout.jsx
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { useStoreSettings } from "../../hooks/useStoreSettings";

export default function LegalLayout({
  title,
  subtitle,
  icon: Icon,
  children,
}) {
  const { settings } = useStoreSettings();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-20">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-pink-500 hover:text-pink-600 bg-white/80 px-4 py-2 rounded-full border border-pink-200 shadow-sm transition-colors"
        >
          <ArrowLeft size={16} /> Volver al catálogo
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="bg-white/90 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-xl border-2 border-pink-100"
      >
        <div className="flex items-start gap-3 mb-4 pb-5 border-b border-pink-100">
          {Icon && (
            <div className="p-3 rounded-2xl bg-pink-100 text-pink-500 flex-shrink-0">
              <Icon size={26} />
            </div>
          )}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-pink-500 leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm text-pauBrown/70 mt-1">{subtitle}</p>
            )}
          </div>
        </div>

        {/* Datos del proveedor / comercio */}
        <div className="bg-pink-50/70 border border-pink-100 rounded-2xl p-4 mb-6 text-xs md:text-sm text-pauBrown/80 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <p>
            <strong>Titular / Razón Social:</strong>{" "}
            {settings.legal_name || settings.brand_name}
          </p>
          <p>
            <strong>RUC:</strong> {settings.ruc || "En trámite / Persona Natural"}
          </p>
          <p>
            <strong>Domicilio:</strong> {settings.fiscal_address}
          </p>
          <p>
            <strong>Correo de contacto:</strong> {settings.contact_email}
          </p>
        </div>

        <div className="space-y-6 text-sm md:text-base text-pauBrown/85 leading-relaxed">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
