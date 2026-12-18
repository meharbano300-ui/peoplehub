export function timeAgo(ts) {
  const s = Math.round((Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return `${Math.round(h / 24)} d ago`;
}
export const mapLink = (lat, lng) => `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=9/${lat}/${lng}`;
export function mapEmbed(lat, lng) {
  const a = Number(lat), o = Number(lng);
  return `https://www.openstreetmap.org/export/embed.html?bbox=${o - 0.25}%2C${a - 0.15}%2C${o + 0.25}%2C${a + 0.15}&layer=mapnik&marker=${a}%2C${o}`;
}

export function nameFromEmail(email) {
  const [local, domain = ""] = email.split("@");
  const parts = local.split(/[._-]+/).filter(Boolean);
  if (parts.length < 2) parts.push(domain.split(".")[0]);
  return parts.slice(0, 2).map((p) => p.replace(/\d+/g, "")).filter(Boolean).map((p) => p[0].toUpperCase() + p.slice(1).toLowerCase()).join(" ");
}
