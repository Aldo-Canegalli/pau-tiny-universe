// src/pages/legal/TermsPage.jsx
import { FileText } from "lucide-react";
import LegalLayout from "./LegalLayout";
import { useStoreSettings } from "../../hooks/useStoreSettings";

export default function TermsPage() {
  const { settings } = useStoreSettings();
  const brand = settings.brand_name;

  return (
    <LegalLayout
      title="Términos y Condiciones"
      subtitle={`Condiciones generales de uso y cotización de ${brand}`}
      icon={FileText}
    >
      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          1. Identificación del Proveedor
        </h2>
        <p>
          El presente sitio web es operado por{" "}
          <strong>{settings.legal_name || brand}</strong>
          {settings.ruc ? ` (RUC ${settings.ruc})` : ""}, con domicilio en{" "}
          {settings.fiscal_address} y correo electrónico de atención{" "}
          <strong>{settings.contact_email}</strong>.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          2. Objeto y Catálogo Digital
        </h2>
        <p>
          La plataforma exhibe el catálogo de productos tejidos a mano de{" "}
          <strong>{brand}</strong>. Las fotografías son referenciales; al ser
          piezas artesanales elaboradas a mano, pueden presentar ligeras
          variaciones propias del trabajo manual o del lote de hilo.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          3. Precios, Cotizaciones y Pedidos
        </h2>
        <p>
          Los precios mostrados en el catálogo están expresados en Soles (S/). La
          confirmación de stock, disponibilidad de materiales, personalizaciones,
          costo de envío y coordinación del pago se realizan directamente por
          nuestro canal oficial de WhatsApp en horario de{" "}
          <strong>{settings.business_hours}</strong>.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          4. Pedidos Personalizados y Tiempos
        </h2>
        <p>
          {settings.delivery_times} Para iniciar la elaboración de pedidos
          personalizados podrá solicitarse un adelanto acordado previamente con
          el cliente vía WhatsApp.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          5. Propiedad Intelectual
        </h2>
        <p>
          Todos los diseños, fotografías, textos, logotipos y elementos gráficos
          de este sitio pertenecen a <strong>{brand}</strong> y no pueden ser
          reproducidos con fines comerciales sin autorización previa.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          6. Legislación Aplicable
        </h2>
        <p>
          Estos términos se rigen por las leyes de la República del Perú,
          incluyendo el Código de Protección y Defensa del Consumidor (Ley N°
          29571).
        </p>
      </section>
    </LegalLayout>
  );
}
