"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buttonVariants } from "@/components/ui/Button";

interface NavItem {
  href: string;
  label: string;
}

const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { href: "/", label: "Beranda" },
  { href: "/work", label: "Studi Kasus" },
  { href: "/services", label: "Layanan" },
  { href: "/contact", label: "Kontak" },
];

const MOBILE_NAV_ITEMS: readonly NavItem[] = [
  ...PRIMARY_NAV_ITEMS,
  { href: "/estimate", label: "Hitung Estimasi" },
];

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold tracking-tight text-foreground sm:text-lg"
          onClick={() => setIsMenuOpen(false)}
        >
          <span>NusaLab</span>
          <span className="font-medium text-muted">Digital</span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "inline-flex min-h-11 items-center rounded-full px-4 text-sm transition-colors duration-150",
                  active
                    ? "font-semibold text-accent underline decoration-2 underline-offset-8"
                    : "font-medium text-muted hover:bg-foreground/5 hover:text-foreground",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/estimate"
            aria-current={isRouteActive(pathname, "/estimate") ? "page" : undefined}
            className={buttonVariants({
              variant: "primary",
              size: "md",
              className: "ml-2",
            })}
          >
            Hitung Estimasi
          </Link>
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors duration-150 hover:border-foreground/40 hover:bg-foreground/5 md:hidden"
        >
          {isMenuOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {isMenuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi mobile"
          className="border-t border-border bg-background px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {MOBILE_NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              const isEstimateCta = item.href === "/estimate";

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className={
                      isEstimateCta
                        ? buttonVariants({
                            variant: "primary",
                            size: "md",
                            className: "mt-2 w-full",
                          })
                        : [
                            "flex min-h-11 items-center justify-between rounded-xl px-4 text-sm transition-colors duration-150",
                            active
                              ? "bg-foreground/5 font-semibold text-accent"
                              : "font-medium text-foreground hover:bg-foreground/5",
                          ].join(" ")
                    }
                  >
                    <span>{item.label}</span>
                    {!isEstimateCta && active ? (
                      <span className="text-xs font-semibold text-accent">
                        Aktif
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
