import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t py-8">
      <div className="container flex max-w-5xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Alex Doe. All rights reserved.
        </p>
        <div className="flex gap-4">
          <Link href="https://linkedin.com" target="_blank" className="text-sm text-muted-foreground transition-colors hover:text-primary">LinkedIn</Link>
          <Link href="https://github.com" target="_blank" className="text-sm text-muted-foreground transition-colors hover:text-primary">GitHub</Link>
          <Link href="/contact" className="text-sm text-muted-foreground transition-colors hover:text-primary">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
