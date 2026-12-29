import { useState } from "react";
import { scholarMediaUrl } from "../../services/scholarMedia";

const sizes = {
  sm: "h-8 w-8 text-label-sm",
  md: "h-12 w-12 text-title-md",
  lg: "h-20 w-20 text-headline-md",
};

function AvatarImage({ photo, localPhoto, name, initials, eager }) {
  const [fallback, setFallback] = useState(0);
  const sources = [...new Set([photo, localPhoto, scholarMediaUrl(null)].filter(Boolean))];
  const src = sources[fallback];
  const alt = `${name} profile`;

  if (!src) return <span role="img" aria-label={alt}>{initials}</span>;

  return <img
    key={src}
    src={src}
    alt={alt}
    
    className="h-full w-full object-cover"
    loading={eager ? "eager" : "lazy"}
    decoding="async"
    onError={() => setFallback(i => i + 1)}
  />;
}

export default function ScholarAvatar({ record, size = "md", shape = "circle", className = "", eager = false }) {
  const name = record?.name || "Scholar";
  const initials = record?.initials || name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();
  const id = record?.googleScholarId;
  const photo = scholarMediaUrl(id);
  const localPhoto = typeof id === "string" && /^[A-Za-z0-9_-]{12}$/.test(id) ? `/uploads/scholars/${id}.jpg` : null;

  return <span className={`inline-flex shrink-0 items-center justify-center overflow-hidden align-middle bg-primary text-on-primary font-semibold ${sizes[size]} ${shape === "square" ? "rounded-xl" : "rounded-full"} ${className}`}>
    <AvatarImage key={photo} photo={photo} localPhoto={localPhoto} name={name} initials={initials} eager={eager} />
  </span>;
}
