// src/hooks/useImageUpload.jsx
import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { convertImageToWebp } from "../lib/imageToWebp";

export const useImageUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const uploadImage = async (file) => {
    setUploading(true);
    setError(null);

    try {
      const { file: fileToUpload, converted: wasConverted } =
        await convertImageToWebp(file);

      const fileExt =
        fileToUpload.type === "image/webp"
          ? "webp"
          : fileToUpload.name.split(".").pop() || "webp";
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
      const filePath = fileName;

      const { error: uploadError } = await supabase.storage
        .from("productos")
        .upload(filePath, fileToUpload, {
          contentType: fileToUpload.type,
          cacheControl: "31536000",
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from("productos")
        .getPublicUrl(filePath);

      setUploading(false);
      return { publicUrl: data.publicUrl, error: null, wasConverted };
    } catch (err) {
      setError(err.message);
      setUploading(false);
      return { publicUrl: null, error: err.message, wasConverted: false };
    }
  };

  const deleteImage = async (publicUrl) => {
    if (!publicUrl) return { error: null };

    try {
      const path = publicUrl.split("/productos/")[1];
      if (!path) return { error: "URL inválida" };

      const { error } = await supabase.storage.from("productos").remove([path]);

      return { error };
    } catch (err) {
      return { error: err.message };
    }
  };

  return { uploadImage, deleteImage, uploading, error };
};
