export function validatePhone(value) {
  const phone = value.trim();
  if (!phone) return "Phone number is required.";
  if (!phone.startsWith("+254")) return "Number must start with the country code +254.";
  if (!/^\+254\d{9}$/.test(phone)) return "Enter +254 followed by 9 digits, e.g. +254712345678.";
  return "";
}
