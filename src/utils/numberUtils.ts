/**
 * Converts Eastern Arabic numerals (٠١٢٣٤٥٦٧٨٩) and Persian numerals (۰۱۲۳۴۵۶۷۸۹)
 * to Western Arabic numerals (0123456789).
 * Also trims leading/trailing whitespace.
 */
export function normalizeArabicNumerals(input: string): string {
  if (!input) return '';
  
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

  let normalized = input.trim();

  for (let i = 0; i < 10; i++) {
    normalized = normalized.replaceAll(arabicDigits[i], String(i));
    normalized = normalized.replaceAll(persianDigits[i], String(i));
  }

  return normalized;
}

/**
 * Clean phone numbers to standard format (digits only, e.g. 0551565085)
 */
export function cleanPhoneNumber(phone: string): string {
  const normalized = normalizeArabicNumerals(phone);
  // Remove non-digit characters except optional leading plus
  return normalized.replace(/[^\d+]/g, '');
}

/**
 * Format currency in Saudi Riyal (ر.س)
 */
export function formatCurrency(amount: number): string {
  return `${amount.toFixed(2)} ر.س`;
}
