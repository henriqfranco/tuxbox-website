export function Terminal({ children }: { children: string }) {
  return (
    <pre
      className="scrollbar-thin overflow-x-auto rounded-xl border bg-muted p-5 font-mono text-sm leading-relaxed text-foreground"
      tabIndex={0}
    >
      <code>{children}</code>
    </pre>
  )
}
