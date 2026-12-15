// src/pages/legal/ShippingReturnsPage.jsx
import { Truck } from "lucide-react";
import LegalLayout from "./LegalLayout";
import { useStoreSettings } from "../../hooks/useStoreSettings";

export default function ShippingReturnsPage() {
  const { settings } = useStoreSettings();

  return (
    <LegalLayout
      title="Envíos, Cambios y Devoluciones"
      subtitle="Cobertura, plazos de elaboración artesanal y condiciones de entrega"
      icon={Truck}
    >
      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          1. Cobertura de Envíos
        </h2>
        <p>{settings.coverage_area}</p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          2. Tiempos de Elaboración y Despacho
        </h2>
        <p>{settings.delivery_times}</p>
        <p className="mt-2">
          Horario de atención y coordinación:{" "}
          <strong>{settings.business_hours}</strong>.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          3. Costo y Modalidad de Entrega
        </h2>
        <p>
          El costo de envío se calcula según el distrito o provincia de destino y
          se informa antes de confirmar tu pedido por WhatsApp. Realizamos envíos
          por courier local en Lima y agencias de transporte confiables para
          provincias.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          4. Política de Cambios y Devoluciones
        </h2>
        <p>{settings.return_policy}</p>
        <p className="mt-2">
          Para solicitar una revisión, contáctanos dentro del plazo indicado
          escribiendo a <strong>{settings.contact_email}</strong> o por nuestro
          WhatsApp oficial adjuntando fotografías del producto.
        </p>
      </section>
    </LegalLayout>
  );
}
