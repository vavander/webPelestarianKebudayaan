// Build embeddable URLs from the values admins store (full URLs or bare IDs).

export function youtubeId(input?: string | null): string | null {
  if (!input) return null;
  const s = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

export function youtubeEmbedUrl(input?: string | null): string | null {
  const id = youtubeId(input);
  return id ? `https://www.youtube.com/embed/${id}` : null;
}

export function sketchfabEmbedUrl(input?: string | null): string | null {
  if (!input) return null;
  const s = input.trim();
  if (/sketchfab\.com\/models\/[A-Za-z0-9]+\/embed/i.test(s)) return s;
  const m = s.match(/sketchfab\.com\/(?:3d-models\/[^/]*-|models\/)([A-Za-z0-9]{12,40})/i);
  const id = m ? m[1] : /^[A-Za-z0-9]{12,40}$/.test(s) ? s : null;
  return id
    ? `https://sketchfab.com/models/${id}/embed?autostart=0&ui_theme=dark`
    : null;
}

export function mapEmbedUrl(
  lat?: number | null,
  lng?: number | null,
): string | null {
  if (lat == null || lng == null) return null;
  return `https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
}
