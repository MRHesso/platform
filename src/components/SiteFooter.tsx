export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 py-8 mt-20">
      <div className="container flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} Codeloom. Learn code, interactively.</p>
        <p className="font-mono text-xs">v1.0.0 · prototype</p>
      </div>
    </footer>
  );
}
