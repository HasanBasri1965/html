// src/utils/format-date.ts

/** API ("15-10-2026") -> <input type="date"> ("2026-10-15") */
export function apiToInputDate(apiDate: string): string {
  const parts = apiDate.split("-");
  if (parts.length !== 3) return apiDate;
  if (parts[0].length === 4) return apiDate; // zaten YYYY-MM-DD
  const [gun, ay, yil] = parts;
  return `${yil}-${ay}-${gun}`;
}

/** <input type="date"> ("2026-10-15") -> API ("15-10-2026") */
export function inputToApiDate(inputDate: string): string {
  const parts = inputDate.split("-");
  if (parts.length !== 3) return inputDate;
  if (parts[2].length === 4) return inputDate; // zaten GG-AA-YYYY
  const [yil, ay, gun] = parts;
  return `${gun}-${ay}-${yil}`;
}

/** "15-10-2026" veya "2026-10-15" -> "15 Ekim 2026" */
export function formatDate(dateStr: string): string {
  const iso = apiToInputDate(dateStr);
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
