"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const SERVICE_LINKS = [
  { href: "/phones", label: "Phones" },
  { href: "/business-it", label: "Business IT" },
  { href: "/surveillance", label: "Surveillance / Access Control" },
  { href: "/details-matter", label: "Details Matter (Car Photography)" },
];

function PortalButtons() {
  const secondaryClass =
    "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-all duration-150 hover:border-[var(--accent)]/40 hover:bg-[var(--surface-2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] min-[1160px]:py-1.5";
  const primaryClass =
    "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] min-[1160px]:py-1.5";

  return (
    <>
      <Link href="https://goatportal.com" className={secondaryClass}>
        <span>GOAT Portal</span>
        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-3)]" strokeWidth={1.75} />
      </Link>
      <a
        href="https://goatportal.com/tickets"
        target="_blank"
        rel="noopener noreferrer"
        className={primaryClass}
      >
        Submit a Ticket<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (dropdownRef.current?.contains(document.activeElement)) {
          dropdownRef.current.querySelector("button")?.focus();
        }
        if (mobileTrigger.current?.getAttribute("aria-expanded") === "true") {
          mobileTrigger.current.focus();
        }
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    function onPointerDown(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const isServiceActive = SERVICE_LINKS.some((item) =>
    pathname.startsWith(item.href)
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--surface-translucent)] backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-contain"
          />
          <span className="text-lg font-semibold tracking-tight text-[var(--text)]">
            The GOAT Tech
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 min-[1160px]:flex">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`rounded-lg px-2 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              pathname === "/"
                ? "bg-[var(--surface-2)] text-[var(--text)]"
                : "text-[var(--text-2)] hover:text-[var(--text)]"
            }`}
          >
            Home
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false); }}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls={servicesOpen ? "services-menu" : undefined}
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                isServiceActive
                  ? "bg-[var(--surface-2)] text-[var(--text)]"
                  : "text-[var(--text-2)] hover:text-[var(--text)]"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                strokeWidth={1.75}
              />
            </button>

            {servicesOpen && (
              <div
                id="services-menu"
                className="absolute left-0 top-full pt-2"
              >
                <div className="w-72 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-1.5 shadow-[var(--shadow-sheet)] backdrop-blur-xl">
                  {SERVICE_LINKS.map((item) => {
                    const active = pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                          active
                            ? "bg-[var(--accent-soft)] text-[var(--accent-text)]"
                            : "text-[var(--text)] hover:bg-[var(--surface-2)]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/flags"
            aria-current={pathname === "/flags" ? "page" : undefined}
            className={`rounded-lg px-2 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              pathname === "/flags"
                ? "bg-[var(--surface-2)] text-[var(--text)]"
                : "text-[var(--text-2)] hover:text-[var(--text)]"
            }`}
          >
            MSP Red Flags
          </Link>

          <Link
            href="/verticals"
            aria-current={pathname === "/verticals" ? "page" : undefined}
            className={`rounded-lg px-2 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              pathname === "/verticals"
                ? "bg-[var(--surface-2)] text-[var(--text)]"
                : "text-[var(--text-2)] hover:text-[var(--text)]"
            }`}
          >
            Verticals
          </Link>

          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={`rounded-lg px-2 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              pathname === "/contact"
                ? "bg-[var(--surface-2)] text-[var(--text)]"
                : "text-[var(--text-2)] hover:text-[var(--text)]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right CTA & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <div className="hidden gap-2.5 min-[1160px]:flex">
            <PortalButtons />
          </div>

          <button
            type="button"
            ref={mobileTrigger}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:bg-[var(--surface-2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] min-[1160px]:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-77px)] overflow-y-auto border-t border-[var(--border)] bg-[var(--surface)] px-5 pb-6 pt-4 min-[1160px]:hidden">
          <nav aria-label="Mobile Navigation" className="space-y-1"
            onClick={event => {
              if (event.target instanceof Element && event.target.closest("a")) setMobileOpen(false);
            }}
          >
            <Link
              href="/"
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-2)]"
            >
              Home
            </Link>
            <div className="py-1">
              <p className="px-3 pb-1 font-mono text-xs uppercase tracking-wider text-[var(--text-3)]">
                Services
              </p>
              {SERVICE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl px-3 py-2 text-base font-medium text-[var(--text-2)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link
              href="/flags"
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-2)]"
            >
              MSP Red Flags
            </Link>
            <Link
              href="/verticals"
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-2)]"
            >
              Verticals
            </Link>
            <Link
              href="/contact"
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-2)]"
            >
              Contact
            </Link>
            <div className="grid gap-2 pt-3">
              <PortalButtons />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
