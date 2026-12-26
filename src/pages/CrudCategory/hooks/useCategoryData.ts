import { useCallback, useEffect, useState, useTransition } from "react";
import axios from "axios";
import type { Category } from "@/types/category";

export type DeleteAction = "delete" | "restore" | "hardDelete";

export interface ConfirmState {
  open: boolean;
  id: string | null;
  action: DeleteAction;
}

interface Toast {
  type: "success" | "error";
  message: string;
}

export default function useCategoryData() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const [confirmState, setConfirmState] = useState<ConfirmState>({
    open: false,
    id: null,
    action: "delete",
  });

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [isPending, startTransition] = useTransition();

  const API_BASE = `${import.meta.env.VITE_API_URL}/v1/categories`;

  const showToast = useCallback(
    (type: "success" | "error", message: string) => {
      setToast({ type, message });
      setTimeout(() => setToast(null), 4000);
    },
    [],
  );

  const fetchCategories = useCallback(async () => {
    try {
      const { data } = await axios.get<{
        success: boolean;
        categories: Category[];
      }>(`${API_BASE}?admin=true`, { withCredentials: true });

      if (data.success) {
        startTransition(() => setCategories(data.categories));
      }
    } catch {
      showToast("error", "Failed to load categories");
    }
  }, [API_BASE, showToast]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const toggleExpand = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const openConfirm = (id: string, action: DeleteAction) => {
    setConfirmState({ open: true, id, action });
  };

  const confirmAction = async () => {
    if (!confirmState.id) return;

    setDeletingId(confirmState.id);

    try {
      if (confirmState.action === "delete") {
        await axios.delete(`${API_BASE}/${confirmState.id}`, {
          withCredentials: true,
        });
      }

      if (confirmState.action === "restore") {
        await axios.patch(`${API_BASE}/${confirmState.id}/restore`, null, {
          withCredentials: true,
        });
      }

      if (confirmState.action === "hardDelete") {
        await axios.delete(`${API_BASE}/${confirmState.id}/force`, {
          withCredentials: true,
        });
      }

      showToast("success", "Action completed successfully");
      fetchCategories();
    } catch {
      showToast("error", "Action failed");
    } finally {
      setDeletingId(null);
      setConfirmState({ open: false, id: null, action: "delete" });
    }
  };

  return {
    categories,
    expanded,
    setExpanded,
    confirmState,
    setConfirmState,
    deletingId,
    toast,
    isPending,
    startTransition,
    API_BASE,
    showToast,
    fetchCategories,
    toggleExpand,
    openConfirm,
    confirmAction,
  };
}
