/** Section label in the hero's style: a pill carrying the three HighLevel
 *  logo colours as dots. */
export default function Eyebrow({ text, className = "", id }: { text: string; className?: string; id?: string }) {
  return (
    <p
      id={id}
      className={`inline-flex items-center gap-2 rounded-full border border-ink/15 bg-background/70 px-4 py-1.5 font-heading text-xs font-semibold tracking-wide text-foreground backdrop-blur-sm ${className}`}
    >
      <span aria-hidden="true" className="flex gap-1">
        <span className="h-2 w-2 rounded-full bg-brand" />
        <span className="h-2 w-2 rounded-full bg-ghl-yellow" />
        <span className="h-2 w-2 rounded-full bg-ghl-green" />
      </span>
      {text}
    </p>
  );
}
