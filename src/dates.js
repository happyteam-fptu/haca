export const WEEKDAYS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

const pad = (n) => String(n).padStart(2, "0");

export const formatDate = (iso) => {
  const d = new Date(iso);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
};

export const formatTime = (iso) => {
  const d = new Date(iso);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export const daysUntil = (date, now = new Date()) =>
  Math.round((startOfDay(date) - startOfDay(now)) / 86400000);

export const nextBirthday = (iso, now = new Date()) => {
  const born = new Date(iso);
  const next = new Date(now.getFullYear(), born.getMonth(), born.getDate());
  if (next < startOfDay(now)) next.setFullYear(now.getFullYear() + 1);
  return next;
};

export const dueLabel = (iso) => {
  const days = daysUntil(new Date(iso));
  if (days < 0) return `Quá hạn ${-days} ngày`;
  if (days === 0) return "Hạn hôm nay";
  if (days === 1) return "Hạn ngày mai";
  return `Còn ${days} ngày`;
};
