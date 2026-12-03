export const waLink = (intl: string, text?: string) =>
  `https://wa.me/${intl}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// 972587781315 → 058-778-1315
export const displayLocal = (intl: string) => {
  if (!intl.startsWith("972")) return `+${intl}`;
  const l = "0" + intl.slice(3);
  return l.length === 10 ? `${l.slice(0, 3)}-${l.slice(3, 6)}-${l.slice(6)}` : l;
};
