/** A centred section title between two fine rules, as in the client's reference. */
export function SectionHeading({ children, id }: { children: string; id?: string }) {
  return (
    <div className="flex items-center gap-[clamp(16px,3vw,32px)]">
      <span aria-hidden data-ui className="h-px flex-1 bg-brown/25" />
      <h2 id={id} className="shrink-0 text-center font-display text-heading">
        {children}
      </h2>
      <span aria-hidden data-ui className="h-px flex-1 bg-brown/25" />
    </div>
  )
}
