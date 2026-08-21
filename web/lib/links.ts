export function safeExternalHref(value: string, fallback = "#") {
  return value.trim() || fallback;
}
