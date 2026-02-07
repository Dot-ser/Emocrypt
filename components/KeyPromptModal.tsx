"use client";

import { Eye, EyeOff } from "lucide-react";

type KeyPromptModalProps = {
  isDark: boolean;
  show: boolean;
  promptKey: string;
  showKey: boolean;
  pendingAction: "encrypt" | "decrypt" | null;
  onChangePromptKey: (value: string) => void;
  onToggleShowKey: () => void;
  onCancel: () => void;
  onConfirm: () => void;
};

export function KeyPromptModal({
  isDark,
  show,
  promptKey,
  showKey,
  pendingAction,
  onChangePromptKey,
  onToggleShowKey,
  onCancel,
  onConfirm,
}: KeyPromptModalProps) {
  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-40 flex items-center justify-center px-4 backdrop-blur-sm ${
        isDark ? "bg-black/70" : "bg-black/20"
      }`}
    >
      <div
        className={`w-full max-w-md  p-6 space-y-4 soft-pop ${
          isDark
            ? "bg-zinc-900 text-zinc-100 border border-zinc-700/60 shadow-2xl"
            : "newsprint-panel"
        }`}
      >
        <h3 className="text-lg font-semibold newsprint-headline">Enter Secret Key</h3>
        <p className={`text-sm ${isDark ? "text-zinc-400" : "news-muted"}`}>
          Required to {pendingAction === "encrypt" ? "encrypt" : "decrypt"} this message.
        </p>
        <input
          value={promptKey}
          onChange={(e) => onChangePromptKey(e.target.value)}
          placeholder="Type your secret key"
          className={`w-full p-4 shadow-inner outline-none focus:ring-2 ${
            isDark
              ? "bg-zinc-800 text-zinc-100 placeholder:text-zinc-500 border border-zinc-700 focus:border-red-400/60 focus:ring-red-400/30"
              : "news-input focus:border-red-400/60 focus:ring-red-400/20"
          }`}
          type={showKey ? "text" : "password"}
        />
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onToggleShowKey}
            className={`flex items-center gap-2 text-xs transition ${
              isDark ? "text-zinc-400 hover:text-zinc-200" : "news-muted news-hover-ink"
            }`}
          >
            {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
            {showKey ? "Hide key" : "Show key"}
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onCancel}
              className={`rounded-full px-4 py-2 text-xs transition ${
                isDark
                  ? "bg-zinc-800 text-zinc-200 border border-zinc-700 hover:bg-zinc-700"
                  : "news-toggle news-hover-ink"
              }`}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="rounded-full bg-red-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition hover:scale-[1.02]"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
