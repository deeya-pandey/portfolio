export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="container-page py-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <a
            href="#home"
            className="font-mono text-base font-semibold tracking-tight text-primary transition-opacity duration-200 hover:opacity-75"
          >
            &lt;DP /&gt;
          </a>
          <span aria-hidden="true" className="hidden h-4 w-px bg-border sm:block" />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Deeya Pandey · Built with React
          </p>
        </div>
      </div>
    </footer>
  );
}
