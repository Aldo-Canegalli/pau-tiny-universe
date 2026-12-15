// src/components/FloatingWhatsApp.jsx
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import {
  formatWhatsappNumber,
  useStoreSettings,
} from "../hooks/useStoreSettings";

export default function FloatingWhatsApp() {
  const { settings } = useStoreSettings();
  const { pathname } = useLocation();
  const [footerVisible, setFooterVisible] = useState(false);

  const isAdminRoute = pathname.startsWith("/admin");

  useEffect(() => {
    const footerEl = document.getElementById("site-footer");
    if (!footerEl || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, [pathname]);

  if (isAdminRoute) return null;

  const phone = formatWhatsappNumber(settings.whatsapp_number);
  const text = encodeURIComponent(
    settings.whatsapp_greeting ||
      "¡Hola Pau! Me encantaría consultar sobre tus tejidos ✨",
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp"
      className={`fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-4 py-3.5 rounded-full shadow-xl shadow-green-500/30 transition-all duration-300 ${
        footerVisible
          ? "opacity-0 translate-y-4 pointer-events-none"
          : "opacity-100 translate-y-0"
      }`}
    >
      <MessageCircle size={22} />
      <span className="hidden sm:inline text-sm">WhatsApp</span>
    </a>
  );
}
