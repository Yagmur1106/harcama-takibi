/**
 * Sayisal tutari Turk Lirasi bicimine cevirir (or. 1250.5 -> "1.250,50 ₺").
 */
export function formatCurrency(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return `${safeAmount.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ₺`;
}

/**
 * Bugunun tarihini YYYY-AA-GG formatinda dondurur.
 */
export function getTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * YYYY-AA-GG formatindaki tarihi okunabilir Turkce tarihe cevirir (or. "19 Ara 2026").
 */
export function formatDateTR(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;

  const months = [
    'Oca',
    'Şub',
    'Mar',
    'Nis',
    'May',
    'Haz',
    'Tem',
    'Ağu',
    'Eyl',
    'Eki',
    'Kas',
    'Ara',
  ];
  const [, year, month, day] = match;
  const monthIndex = Number(month) - 1;
  return `${Number(day)} ${months[monthIndex] ?? month} ${year}`;
}

/**
 * Tarih metninin gecerli bir YYYY-AA-GG tarihi olup olmadigini kontrol eder.
 */
export function isValidISODate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

/**
 * Kullanici girisini (virgullu veya noktali) sayiya cevirir.
 */
export function parseAmountInput(value: string): number {
  const normalized = value.trim().replace(',', '.');
  return Number(normalized);
}

/**
 * Yeni kayitlar icin benzersiz bir id uretir.
 */
export function generateId(): string {
  return `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}
