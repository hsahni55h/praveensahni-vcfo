"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { siteConfig, type NavItem } from "@content/site";
import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";

const nav: readonly NavItem[] = siteConfig.nav;

function ServicesDropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className="relative flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "py-2 text-sm font-medium transition-colors",
          active ? "text-accent" : "text-ink/80 hover:text-ink",
        )}
      >
        {item.label}
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        aria-label={`${item.label} menu`}
        // Keyboard activation (detail 0) toggles. Pointer clicks only open, because hover
        // (or a touch tap, which also fires mouseenter) has already opened the menu.
        onClick={(event) => setOpen((value) => (event.detail === 0 ? !value : true))}
        className="text-ink/70 hover:text-ink ml-0.5 rounded p-1.5"
      >
        <ChevronDown
          aria-hidden="true"
          className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
        />
      </button>
      {open ? (
        <div
          id="services-menu"
          className="absolute top-full left-1/2 z-50 w-72 -translate-x-1/2 pt-3"
        >
          <ul className="border-line rounded-2xl border bg-white p-2 shadow-xl shadow-slate-900/10">
            {item.children?.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={() => setOpen(false)}
                  className="hover:bg-surface block rounded-xl px-4 py-3"
                >
                  <span className="text-ink block text-sm font-semibold">{child.label}</span>
                  {child.description ? (
                    <span className="text-muted mt-0.5 block text-xs">{child.description}</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);

  // Close the mobile menu whenever the route changes (including browser back/forward).
  if (open && openedAt !== pathname) {
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const toggle = () => {
    setOpenedAt(pathname);
    setOpen((value) => !value);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <header className="border-line bg-paper/95 sticky top-0 z-40 border-b backdrop-blur">
      <Container className="flex h-18 items-center justify-between gap-3 sm:gap-6">
        <Logo onClick={() => setOpen(false)} />

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) =>
            item.children ? (
              <ServicesDropdown key={item.href} item={item} active={Boolean(isActive(item.href))} />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "py-2 text-sm font-medium transition-colors",
                  isActive(item.href) ? "text-accent" : "text-ink/80 hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
          <ButtonLink href={siteConfig.cta.href} size="sm">
            {siteConfig.cta.label}
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="text-ink border-line inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full border bg-white px-3 text-sm font-medium sm:px-4 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={toggle}
        >
          {open ? (
            <X aria-hidden="true" className="h-4 w-4" />
          ) : (
            <Menu aria-hidden="true" className="h-4 w-4" />
          )}
          <span className="sr-only sm:not-sr-only">{open ? "Close" : "Menu"}</span>
        </button>
      </Container>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          // Any link tap closes the menu, even when it points at the current page.
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setOpen(false);
          }}
          className="border-line max-h-[calc(100dvh-9rem-env(safe-area-inset-bottom))] overflow-y-auto border-t bg-white md:max-h-[calc(100dvh-4.5rem)] lg:hidden"
        >
          <Container className="flex flex-col py-4">
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "block rounded-lg px-2 py-3 text-base font-medium",
                      isActive(item.href) ? "text-accent" : "text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <ul className="border-line mb-2 ml-3 border-l pl-3">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="text-muted hover:text-ink block rounded-lg px-2 py-3 text-sm"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
            <ButtonLink href={siteConfig.cta.href} className="mt-4 w-full">
              {siteConfig.cta.label}
            </ButtonLink>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
