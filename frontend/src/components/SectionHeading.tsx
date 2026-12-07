interface Props { eyebrow: string; title: string; copy?: string }

export function SectionHeading({ eyebrow, title, copy }: Props) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}
