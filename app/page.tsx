"use client";

import { useEffect, useMemo, useState } from "react";
import { encryptText, decryptText } from "@/lib/crypto";
import { bytesToEmoji, emojiToBytes } from "@/lib/emoji";
import { Shield, Sparkles, AlertTriangle, Copy, Lock, Unlock, Check } from "lucide-react";
import { ToastMessage } from "@/components/ToastMessage";
import { ThemeToggle } from "@/components/ThemeToggle";
import { KeyPromptModal } from "@/components/KeyPromptModal";

export default function Home() {
  const [msg, setMsg] = useState("");
  const [key, setKey] = useState("");
  const [cipherEmoji, setCipherEmoji] = useState("");
  const [cipherInput, setCipherInput] = useState("");
  const [decrypted, setDecrypted] = useState("");
  const [toast, setToast] = useState<{ message: string; tone: "error" | "info" } | null>(
    null
  );
  const [toastHiding, setToastHiding] = useState(false);
  const [copyState, setCopyState] = useState<"cipher" | "plain" | null>(null);
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [mode, setMode] = useState<"encrypt" | "decrypt">("encrypt");
  const [showKeyPrompt, setShowKeyPrompt] = useState(false);
  const [promptKey, setPromptKey] = useState("");
  const [pendingAction, setPendingAction] = useState<"encrypt" | "decrypt" | null>(
    null
  );
  const [themeMode, setThemeMode] = useState<"light" | "dark" | "system">("system");
  const [systemDark, setSystemDark] = useState(false);

  useEffect(() => {
    if (!toast) return;
    setToastHiding(false);
    const hideTimer = setTimeout(() => setToastHiding(true), 2800);
    const clearTimer = setTimeout(() => {
      setToast(null);
      setToastHiding(false);
    }, 3200);
    return () => {
      clearTimeout(hideTimer);
      clearTimeout(clearTimer);
    };
  }, [toast]);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");
    if (storedTheme === "light" || storedTheme === "dark" || storedTheme === "system") {
      setThemeMode(storedTheme);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("theme", themeMode);
  }, [themeMode]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => setSystemDark(media.matches);
    handleChange();
    if (media.addEventListener) {
      media.addEventListener("change", handleChange);
    } else {
      media.addListener(handleChange);
    }
    return () => {
      if (media.removeEventListener) {
        media.removeEventListener("change", handleChange);
      } else {
        media.removeListener(handleChange);
      }
    };
  }, []);

  const isDark = themeMode === "system" ? systemDark : themeMode === "dark";

  const keyStrength = useMemo(() => {
    if (!key) return { label: "Enter a key", tone: "text-zinc-400" };
    if (key.length >= 16) return { label: "Strong key", tone: "text-emerald-300" };
    if (key.length >= 8) return { label: "Okay key", tone: "text-yellow-300" };
    return { label: "Weak key", tone: "text-red-300" };
  }, [key]);

  function requestKey(nextAction: "encrypt" | "decrypt") {
    setPendingAction(nextAction);
    setPromptKey(key);
    setShowKeyPrompt(true);
  }

  async function performEncrypt(activeKey: string) {
    if (!msg) {
      setToast({ message: "Enter a message to encrypt.", tone: "error" });
      return;
    }
    setToast(null);
    setIsEncrypting(true);
    try {
      const bytes = await encryptText(msg, activeKey);
      const emoji = bytesToEmoji(bytes);
      setCipherEmoji(emoji);
      setCipherInput(emoji);
      setDecrypted("");
    } catch (err) {
      console.error(err);
      setToast({ message: "Encryption failed. Please try again.", tone: "error" });
    } finally {
      setIsEncrypting(false);
    }
  }

  async function performDecrypt(activeKey: string) {
    if (!cipherInput) {
      setToast({ message: "Invalid operation.", tone: "error" });
      return;
    }
    setToast(null);
    setIsDecrypting(true);
    try {
      const bytes = emojiToBytes(cipherInput);
      const text = await decryptText(bytes, activeKey);
      setDecrypted(text);
    } catch (err) {
      console.error(err);
      setDecrypted("");
      setToast({ message: "Invalid operation.", tone: "error" });
    } finally {
      setIsDecrypting(false);
    }
  }

  function handleEncrypt() {
    if (!key) {
      requestKey("encrypt");
      return;
    }
    void performEncrypt(key);
  }

  function handleDecrypt() {
    if (!key) {
      requestKey("decrypt");
      return;
    }
    void performDecrypt(key);
  }

  function confirmKeyPrompt() {
    if (!promptKey.trim()) {
      setToast({ message: "Enter a secret key to continue.", tone: "error" });
      return;
    }
    const nextAction = pendingAction;
    setKey(promptKey.trim());
    setShowKeyPrompt(false);
    setPendingAction(null);
    if (nextAction === "encrypt") {
      void performEncrypt(promptKey.trim());
    } else if (nextAction === "decrypt") {
      void performDecrypt(promptKey.trim());
    }
  }

  async function copyText(text: string, source: "cipher" | "plain") {
    try {
      await navigator.clipboard.writeText(text);
      setCopyState(source);
      setTimeout(() => setCopyState(null), 1400);
    } catch (err) {
      console.error(err);
      setToast({ message: "Copy failed. Your browser may block clipboard access.", tone: "error" });
    }
  }

  return (
    <main
      className={`min-h-screen newsprint-bg newsprint-text px-0 py-0 relative overflow-hidden theme-transition ${
        isDark ? "theme-dark" : ""
      }`}
    >

      <ToastMessage toast={toast} isDark={isDark} isHiding={toastHiding} />

      <KeyPromptModal
        isDark={isDark}
        show={showKeyPrompt}
        promptKey={promptKey}
        showKey={showKey}
        pendingAction={pendingAction}
        onChangePromptKey={setPromptKey}
        onToggleShowKey={() => setShowKey((prev) => !prev)}
        onCancel={() => {
          setShowKeyPrompt(false);
          setPendingAction(null);
        }}
        onConfirm={confirmKeyPrompt}
      />

      <div className="relative w-full min-h-screen mx-auto news-sheet">
        <header className="news-masthead fade-in-up">
          <div className="news-meta">Vol. 1 • No. 7</div>
          <div className="news-title">The Emoji Encrypt</div>
          <div className="news-meta">Saturday, February 7, 1692 • Est. 1692</div>
          <div className="news-meta">Contact: https://alosiousbenny.me</div>
          <div className="mt-3 flex justify-center">
            <ThemeToggle
              themeMode={themeMode}
              onToggle={() =>
                setThemeMode((prev) =>
                  prev === "system" ? "dark" : prev === "dark" ? "light" : "system"
                )
              }
            />
          </div>
          <div className="news-rule" />
        </header>

        <section className="news-columns fade-in-up">
          <div className="space-y-5">
            <div className="space-y-3">
              <div className="news-kicker">Front Page</div>
              <h1 className="text-3xl sm:text-4xl font-semibold newsprint-headline">
                EmoCrypt, The Emoji Cipher Editor
              </h1>
              <p className="news-muted">
                Encrypt messages locally with AES-256-GCM and share them as emoji ciphertext.
                Nothing leaves your browser, only the emojis do.
              </p>
              <div className="flex flex-wrap gap-2 text-[11px] sm:text-xs news-subtle">
                <span className="news-chip px-3 py-1">AES-256-GCM</span>
                <span className="news-chip px-3 py-1">Client-side only</span>
                <span className="news-chip px-3 py-1">Emoji-safe transport</span>
              </div>
            </div>

            <div className="news-panel space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-sm news-muted news-panel-title">Choose Your Operation</div>
                <div className="inline-flex news-toggle p-1 soft-pop ">
                  <button
                    type="button"
                    onClick={() => setMode("encrypt")}
                    className={`px-4 py-2 text-xs font-semibold transition ${
                      mode === "encrypt"
                        ? "bg-red-500 text-white"
                        : "news-subtle news-hover-ink"
                    }`}
                  >
                    Encrypt
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("decrypt")}
                    className={`px-4 py-2 text-xs font-semibold transition ${
                      mode === "decrypt"
                        ? "bg-red-500 text-white"
                        : "news-subtle news-hover-ink"
                    }`}
                  >
                    Decrypt
                  </button>
                </div>
              </div>
              <p className="text-xs news-subtle">Key required for both encryption and decryption.</p>
            </div>

            {mode === "encrypt" ? (
              <div className="news-panel space-y-4 soft-pop">
                <div className="flex items-center gap-3">
                  <Lock className="text-red-300" />
                  <h3 className="text-lg font-semibold news-panel-title">Encrypt</h3>
                </div>
                <textarea
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Type your secret message..."
                  className="min-h-[160px] w-full news-input p-4 shadow-inner outline-none focus:border-red-400/60 focus:ring-2 focus:ring-red-400/20"
                />
                <button
                  onClick={handleEncrypt}
                  disabled={isEncrypting}
                  className={`w-full px-6 py-3 font-semibold shadow-lg transition hover:scale-[1.02] hover:shadow-red-500/20 disabled:cursor-not-allowed disabled:opacity-60 ${
                    isDark ? "bg-red-500 text-white" : "bg-white text-zinc-900"
                  }`}
                >
                  {isEncrypting ? "Encrypting..." : "Encrypt to Emoji"}
                </button>

                {cipherEmoji && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium news-ink">Emoji Ciphertext</h4>
                      <button
                        onClick={() => copyText(cipherEmoji, "cipher")}
                        className="flex items-center gap-2 text-xs news-subtle transition news-hover-ink"
                      >
                        {copyState === "cipher" ? <Check size={14} /> : <Copy size={14} />}
                        {copyState === "cipher" ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <textarea
                      value={cipherEmoji}
                      readOnly
                      className="min-h-[120px] w-full news-output p-4 shadow-inner"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="news-panel space-y-4 soft-pop">
                <div className="flex items-center gap-3">
                  <Unlock className="text-red-300" />
                  <h3 className="text-lg font-semibold news-panel-title">Decrypt</h3>
                </div>
                <textarea
                  value={cipherInput}
                  onChange={(e) => {
                    setCipherInput(e.target.value);
                    setToast(null);
                  }}
                  placeholder="Paste emoji ciphertext..."
                  className="min-h-[160px] w-full news-input p-4 shadow-inner outline-none focus:border-red-400/60 focus:ring-2 focus:ring-red-400/20"
                />
                <button
                  onClick={handleDecrypt}
                  disabled={isDecrypting}
                  className="w-full bg-red-500 px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:shadow-red-500/30 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isDecrypting ? "Decrypting..." : "Decrypt Message"}
                </button>

                {decrypted && (
                  <div className="news-output p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs uppercase tracking-[0.3em] news-subtle">
                        Decrypted
                      </h4>
                      <button
                        onClick={() => copyText(decrypted, "plain")}
                        className="flex items-center gap-2 text-xs news-subtle transition news-hover-ink"
                      >
                        {copyState === "plain" ? <Check size={14} /> : <Copy size={14} />}
                        {copyState === "plain" ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <p className="text-lg news-ink whitespace-pre-wrap">{decrypted}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <aside className="space-y-5">
            <div className="news-panel">
              <Shield className="text-red-300 mb-3" />
              <h3 className="text-lg font-semibold news-panel-title">How It Works</h3>
              <p className="text-sm news-muted mt-2">
                We derive a key from your secret phrase with PBKDF2, then encrypt the message
                using AES-256-GCM in your browser. The encrypted bytes are encoded into emojis
                so you can paste them anywhere without losing information.
              </p>
            </div>

            <div className="news-panel">
              <Sparkles className="text-red-300 mb-3" />
              <h3 className="text-lg font-semibold news-panel-title">Quick Flow</h3>
              <ol className="text-sm news-muted space-y-2 mt-2">
                <li>1. Create a strong key.</li>
                <li>2. Encrypt your message.</li>
                <li>3. Share the emojis.</li>
                <li>4. Decrypt with the same key.</li>
              </ol>
            </div>

            <div className="news-panel" style={{ borderColor: "rgba(255, 59, 59, 0.4)" }}>
              <AlertTriangle className="text-red-300 mb-3" />
              <h3 className="text-lg font-semibold news-panel-title">Security Reminder</h3>
              <p className="text-sm news-alert mt-2">
                Anyone with the key can decrypt the emojis. Treat the key like a password and
                avoid reusing it for other services.
              </p>
            </div>
          </aside>
        </section>

        <footer className="news-masthead mt-10">
          <div className="news-rule" />
          <div className="mt-4 text-xs news-subtle tracking-[0.3em]">
            Developed by DOT-007
          </div>
        </footer>
      </div>
    </main>
  );
}
