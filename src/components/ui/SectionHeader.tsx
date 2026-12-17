interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div className={`mb-12 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="type-label mb-3">{eyebrow}</p>}
      <h2 className="type-h2 text-on-surface">{title}</h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-on-surface-variant">{description}</p>
      )}
    </div>
  );
}
