// src/components/ui/ConfirmDialog.tsx
import { X } from "lucide-react";
import { useCountdown } from "@/hooks/useCountdown";
import React from "react";

interface Props {
  open: boolean;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "danger" | "warning" | "success";
  autoCloseSeconds?: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger",
  autoCloseSeconds,
  onConfirm,
  onCancel,
}: Props) {
  const seconds = useCountdown(open ? autoCloseSeconds : undefined);

  React.useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && open && onCancel();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open, onCancel]);

  if (!open) return null;

  const colors = {
    danger: "bg-red-600 hover:bg-red-700 ring-red-500",
    warning: "bg-yellow-600 hover:bg-yellow-700 ring-yellow-500",
    success: "bg-emerald-600 hover:bg-emerald-700 ring-emerald-500",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onCancel} />

      <div className="animate-in fade-in zoom-in-95 relative w-full max-w-md border border-gray-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3.5">
          <h3 className="text-base font-semibold text-gray-900">{title}</h3>

          <button
            onClick={onCancel}
            className="flex size-8 items-center justify-center text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
            aria-label="Close dialog"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Content */}
        <div className="px-4 py-5">
          <p className="text-sm leading-6 text-gray-600">{description}</p>

          {autoCloseSeconds && seconds > 0 && (
            <p className="mt-3 text-xs text-gray-500">
              Auto-closing in {seconds}s...
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 border-t border-gray-200 bg-gray-50 px-4 py-3">
          <button
            onClick={onCancel}
            className="border border-gray-200 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
          >
            {cancelText}
          </button>

          <button
            onClick={onConfirm}
            className={`px-3.5 py-2 text-sm font-medium text-white transition-colors ${colors[variant]}`}
          >
            {confirmText} {autoCloseSeconds && seconds > 0 && `(${seconds}s)`}
          </button>
        </div>
      </div>
    </div>
  );
}
