// src/components/Footer.jsx
import { Link } from "react-router-dom";
import { BookOpenCheck, Clock, Mail, MapPin, ShieldCheck } from "lucide-react";
import { useStoreSettings } from "../hooks/useStoreSettings";

export default function Footer() {
  const { settings } = useStoreSettings();

  return (
    <footer
      id="site-footer"
      className="mt-12 border-t-2 border-pink-200/60 bg-white/75 backdrop-blur-md text-pauBrown relative z-10"
    >
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Marca e información de atención */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt={settings.brand_name}
              className="w-11 h-11 rounded-full border-2 border-pink-200 bg-white shadow-sm"
            />
            <div>
              <h3 className="font-bold text-lg text-pink-500 leading-tight">
                {settings.brand_name}
              </h3>
              <p className="text-xs text-pauBrown/65">
                {settings.legal_name}
                {settings.ruc ? ` • RUC ${settings.ruc}` : ""}
              </p>
            </div>
          </div>

          <div className="space-y-1.5 text-xs text-pauBrown/80">
            <p className="flex items-start gap-2">
              <Clock size={14} className="text-pink-400 mt-0.5 flex-shrink-0" />
              <span>{settings.business_hours}</span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin
                size={14}
                className="text-pink-400 mt-0.5 flex-shrink-0"
              />
              <span>{settings.coverage_area}</span>
            </p>
            <p className="flex items-start gap-2">
              <Mail size={14} className="text-pink-400 mt-0.5 flex-shrink-0" />
              <span>{settings.contact_email}</span>
            </p>
          </div>
        </div>

        {/* Enlaces legales */}
        <div className="space-y-2.5">
          <h4 className="font-bold text-sm text-pink-500 uppercase tracking-wider flex items-center gap-1.5">
            <ShieldCheck size={16} /> Información Legal
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                to="/terminos"
                className="hover:text-pink-500 transition-colors"
              >
                Términos y Condiciones
              </Link>
            </li>
            <li>
              <Link
                to="/privacidad"
                className="hover:text-pink-500 transition-colors"
              >
                Política de Privacidad (Ley N° 29733)
              </Link>
            </li>
            <li>
              <Link
                to="/envios-devoluciones"
                className="hover:text-pink-500 transition-colors"
              >
                Envíos, Cambios y Devoluciones
              </Link>
            </li>
          </ul>
        </div>

        {/* Libro de Reclamaciones INDECOPI */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-pink-500 uppercase tracking-wider">
            Defensa del Consumidor
          </h4>
          <Link
            to="/libro-reclamaciones"
            className="flex items-center gap-3 p-4 rounded-2xl bg-pink-50/90 hover:bg-pink-100/90 border-2 border-pink-200 transition-all shadow-sm group"
          >
            <div className="p-2.5 rounded-xl bg-white text-pink-500 shadow-sm group-hover:scale-105 transition-transform">
              <BookOpenCheck size={24} />
            </div>
            <div>
              <p className="font-bold text-sm text-pink-600">
                Libro de Reclamaciones
              </p>
              <p className="text-xs text-pauBrown/70">
                Conforme al Reglamento de INDECOPI
              </p>
            </div>
          </Link>
        </div>
      </div>

      <div className="border-t border-pink-100 py-4 px-4 text-center text-xs text-pauBrown/60 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
        <span>
          © {new Date().getFullYear()} {settings.brand_name}. Hecho con 💖 y
          mucho hilo.
        </span>
        <Link
          to="/admin"
          className="text-pauBrown/45 hover:text-pink-500 transition-colors"
        >
          Administración
        </Link>
      </div>
    </footer>
  );
}
