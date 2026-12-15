// src/pages/legal/PrivacyPage.jsx
import { ShieldCheck } from "lucide-react";
import LegalLayout from "./LegalLayout";
import { useStoreSettings } from "../../hooks/useStoreSettings";

export default function PrivacyPage() {
  const { settings } = useStoreSettings();
  const brand = settings.brand_name;

  return (
    <LegalLayout
      title="Política de Privacidad"
      subtitle="Protección de Datos Personales conforme a la Ley N° 29733 (Perú)"
      icon={ShieldCheck}
    >
      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          1. Responsable del Tratamiento
        </h2>
        <p>
          <strong>{settings.legal_name || brand}</strong>
          {settings.ruc ? ` (RUC ${settings.ruc})` : ""}, con domicilio en{" "}
          {settings.fiscal_address}, es responsable del tratamiento de los datos
          personales que el usuario proporcione voluntariamente mediante nuestros
          formularios web (como el Libro de Reclamaciones Virtual) o canales de
          contacto directos.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          2. Datos Recopilados y Finalidad
        </h2>
        <p>
          Los datos personales solicitados (nombre completo, documento de
          identidad, correo electrónico, teléfono y dirección) se utilizan
          exclusivamente para:
        </p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>
            Atender cotizaciones, coordinar pedidos personalizados y realizar
            entregas a domicilio.
          </li>
          <li>
            Registrar, gestionar y responder reclamos o quejas ingresados en el
            Libro de Reclamaciones Virtual conforme al D.S. N° 011-2011-PCM.
          </li>
          <li>
            Cumplir con obligaciones legales vigentes en el territorio peruano.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          3. Confidencialidad y Seguridad
        </h2>
        <p>
          No vendemos, cedemos ni compartimos sus datos personales con terceros
          ajenos a la gestión operativa de entrega o cumplimiento normativo. Las
          hojas del Libro de Reclamaciones se almacenan con acceso restringido
          exclusivo para la administración.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-pink-500 mb-2">
          4. Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición)
        </h2>
        <p>
          De acuerdo con la Ley N° 29733 y su Reglamento, el titular de los
          datos puede ejercer sus derechos ARCO enviando una solicitud al correo{" "}
          <strong>{settings.contact_email}</strong> indicando su nombre completo,
          número de documento y el detalle de su requerimiento.
        </p>
      </section>
    </LegalLayout>
  );
}
