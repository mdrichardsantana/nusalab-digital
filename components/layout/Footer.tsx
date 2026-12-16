import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/work", label: "Studi Kasus" },
  { href: "/services", label: "Layanan" },
  { href: "/estimate", label: "Estimasi Proyek" },
  { href: "/contact", label: "Kontak & Brief" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div className="max-w-md space-y-2">
          <p className="text-base font-bold tracking-tight text-foreground">
            NusaLab <span className="font-medium text-muted">Digital</span>
          </p>
          <p className="text-sm leading-relaxed text-muted">
            Studio pengembangan web, desain UI/UX, dan produk digital.
          </p>
          <p className="text-xs leading-relaxed text-muted">
            Catatan portofolio: NusaLab Digital, seluruh klien, studi kasus,
            dan metrik di website ini bersifat fiktif.
          </p>
        </div>

        <nav aria-label="Navigasi footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-sm font-medium text-muted transition-colors duration-150 hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
