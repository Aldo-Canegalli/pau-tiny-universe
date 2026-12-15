// src/hooks/useComplaints.jsx
import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export async function submitComplaint(payload) {
  const { data, error } = await supabase.rpc("submit_complaint", {
    p_type: payload.type,
    p_doc_type: payload.doc_type,
    p_doc_number: payload.doc_number,
    p_full_name: payload.full_name,
    p_email: payload.email,
    p_phone: payload.phone,
    p_address: payload.address,
    p_is_minor: Boolean(payload.is_minor),
    p_guardian_name: payload.is_minor ? payload.guardian_name || null : null,
    p_guardian_doc: payload.is_minor ? payload.guardian_doc || null : null,
    p_item_type: payload.item_type,
    p_item_description: payload.item_description,
    p_claimed_amount:
      payload.claimed_amount !== "" && payload.claimed_amount != null
        ? Number(payload.claimed_amount)
        : null,
    p_detail: payload.detail,
    p_consumer_request: payload.consumer_request,
  });

  if (error) {
    return { data: null, error };
  }

  const record = Array.isArray(data) ? data[0] : data;
  return { data: record, error: null };
}

export function useComplaints(enabled = true) {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);

  const fetchComplaints = useCallback(async () => {
    if (!enabled) return;
    setLoading(true);
    setError(null);

    const { data, error: fetchError } = await supabase
      .from("complaints")
      .select("*")
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setComplaints(data || []);
    }
    setLoading(false);
  }, [enabled]);

  useEffect(() => {
    if (enabled) {
      fetchComplaints();
    }
  }, [enabled, fetchComplaints]);

  const updateComplaint = async (id, { status, admin_response }) => {
    const trimmedResponse = admin_response?.trim() || null;
    const updates = {
      status,
      admin_response: trimmedResponse,
      responded_at: trimmedResponse ? new Date().toISOString() : null,
    };

    const { data, error: updateError } = await supabase
      .from("complaints")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (!updateError) {
      await fetchComplaints();
    }

    return { data, error: updateError };
  };

  return {
    complaints,
    loading,
    error,
    refresh: fetchComplaints,
    updateComplaint,
  };
}
