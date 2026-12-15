// src/hooks/useStoreSettings.jsx
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { supabase } from "../lib/supabaseClient";

export const DEFAULT_STORE_SETTINGS = {
  id: 1,
  brand_name: "Pau's Tiny Universe",
  legal_name: "Pau's Tiny Universe",
  ruc: "",
  fiscal_address: "Lima, Perú",
  contact_email: "contacto@paustinyuniverse.pe",
  whatsapp_number: "51938278149",
  whatsapp_greeting:
    "¡Hola Pau! Me encantaría consultar sobre tus tejidos ✨",
  business_hours: "Lunes a Sábado de 9:00 a.m. a 7:00 p.m.",
  coverage_area: "Lima Metropolitana y envíos a todo el Perú",
  delivery_times:
    "Productos en stock: 1 a 3 días hábiles. Tejidos a pedido: según el tiempo estimado de cada producto.",
  return_policy:
    "Al ser productos tejidos a mano y personalizados bajo pedido, los cambios o devoluciones aplican únicamente por fallas de elaboración o error en el envío dentro de los 7 días calendario posteriores a la entrega.",
  hero_subtitle: "Tejidos a mano con amor, hechos especialmente para ti ✨",
  hero_image_url: "",
};

export function formatWhatsappNumber(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return "51938278149";
  if (digits.length === 9 && digits.startsWith("9")) {
    return `51${digits}`;
  }
  return digits;
}

const StoreSettingsContext = createContext(null);

export function StoreSettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_STORE_SETTINGS);
  const [loading, setLoading] = useState(true);

  const fetchSettings = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("store_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (!error && data) {
      setSettings({
        ...DEFAULT_STORE_SETTINGS,
        ...data,
        hero_image_url: data.hero_image_url || "",
      });
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSettings = async (updates) => {
    const payload = {
      ...updates,
      id: 1,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from("store_settings")
      .upsert(payload, { onConflict: "id" })
      .select()
      .single();

    if (!error && data) {
      setSettings({
        ...DEFAULT_STORE_SETTINGS,
        ...data,
        hero_image_url: data.hero_image_url || "",
      });
    }

    return { data, error };
  };

  return (
    <StoreSettingsContext.Provider
      value={{
        settings,
        loading,
        updateSettings,
        refresh: fetchSettings,
      }}
    >
      {children}
    </StoreSettingsContext.Provider>
  );
}

export function useStoreSettings() {
  const context = useContext(StoreSettingsContext);
  if (!context) {
    throw new Error(
      "useStoreSettings debe usarse dentro de un StoreSettingsProvider",
    );
  }
  return context;
}
