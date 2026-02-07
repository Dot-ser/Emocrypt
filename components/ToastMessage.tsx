"use client";

import { AlertTriangle } from "lucide-react";

type Toast = {
  message: string;
  tone: "error" | "info";
};

type ToastMessageProps = {
  toast: Toast | null;
  isDark: boolean;
  isHiding: boolean;
};

export function ToastMessage({ toast, isDark, isHiding }: ToastMessageProps) {
  if (!toast) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 ${
        isHiding ? "news-slip-out" : "news-slip"
      }`}
    >
      <div
        className={`pointer-events-auto w-full border-b shadow-lg ${
          isDark
            ? "bg-neutral-900 border-white/10"
            : "bg-[#f5f1e8] border-black/20"
        }`}
      >
        <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3">
          
          {/* BREAKING LABEL */}
          <div
            className={`flex items-center gap-2 border-r pr-4 ${
              isDark ? "border-white/20" : "border-black/20"
            }`}
          >
            <AlertTriangle
              size={18}
              className={toast.tone === "error" ? "text-red-500" : "text-emerald-600"}
            />
            <span
              className={`text-xs font-extrabold tracking-[0.25em] ${
                isDark ? "text-white" : "text-black"
              }`}
              style={{ fontFamily: "Georgia, serif" }}
            >
              BREAKING NEWS
            </span>
          </div>

          {/* MESSAGE */}
          <p
            className={`text-sm md:text-base font-semibold ${
              isDark ? "text-white" : "text-zinc-900"
            }`}
            style={{ fontFamily: "Georgia, serif" }}
          >
            {toast.message}
          </p>
        </div>

        {/* bottom paper shadow line */}
        <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-black/20 to-transparent" />
      </div>
    </div>
  );
}
