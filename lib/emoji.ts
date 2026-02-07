// lib/emoji.ts

const BASE64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const EMOJIS = [
  "😀","😁","😂","🤣","😃","😄","😅","😆","😉","😊","😋","😎","😍","😘","😗","😙",
  "😚","🙂","🤗","🤩","🤔","🤨","😐","😑","😶","🙄","😏","😣","😥","😮","🤐","😯",
  "😪","😫","😴","😌","😛","😜","😝","🤤","😒","😓","😔","😕","🙃","🤑","😲","😤",
  "😢","😭","😦","😧","😨","😩","🤯","😬","😰","😱","🥵","🥶","😳","🤪","😵","😡"
];
const PADDING_EMOJI = "🧩";

const emojiToBase64 = new Map<string, string>(
  EMOJIS.map((emoji, index) => [emoji, BASE64_CHARS[index]])
);
emojiToBase64.set(PADDING_EMOJI, "=");

function bytesToBase64(bytes: Uint8Array) {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.slice(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

function base64ToBytes(base64: string) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function bytesToEmoji(bytes: Uint8Array) {
  const base64 = bytesToBase64(bytes);
  return Array.from(base64)
    .map((char) => (char === "=" ? PADDING_EMOJI : EMOJIS[BASE64_CHARS.indexOf(char)]))
    .join("");
}

export function emojiToBytes(emojiStr: string) {
  const compact = emojiStr.replace(/\s+/g, "");
  if (!compact) {
    throw new Error("Emoji ciphertext is empty.");
  }

  const base64 = Array.from(compact)
    .map((emoji) => {
      const char = emojiToBase64.get(emoji);
      if (!char) {
        throw new Error("Invalid emoji ciphertext.");
      }
      return char;
    })
    .join("");

  return base64ToBytes(base64);
}
