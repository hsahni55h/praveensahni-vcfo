"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { NavChild, NavItem } from "@content/site";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

// Grace period so the menu survives the pointer moving from "Services" into the panel.
const CLOSE_DELAY_MS = 150;

/** One service area in the menu panel: icon, title and tagline. */
function MenuEntry({ entry, onNavigate }: { entry: NavChild; onNavigate: () => void }) {
  return (
    <Link
      href={entry.href}
      onClick={onNavigate}
      className="group hover:bg-surface flex gap-4 rounded-xl p-3"
    >
      <span className="bg-accent-soft text-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
        <Icon name={entry.icon} className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="text-ink group-hover:text-brand block text-sm font-semibold">
          {entry.label}
        </span>
        <span className="text-muted mt-0.5 block text-sm">{entry.description}</span>
      </span>
    </Link>
  );
}

/** Desktop Services item: opens a full-width panel listing every service area. */
export function ServicesMenu({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const cancelClose = () => clearTimeout(closeTimer.current);
  const show = () => {
    cancelClose();
    setOpen(true);
  };
  const hide = () => {
    cancelClose();
    setOpen(false);
  };

  useEffect(() => cancelClose, []);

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
    // Stretches to the header's full height, so there is no gap between "Services" and the panel.
    <div
      ref={wrapperRef}
      className="flex items-center self-stretch"
      onMouseEnter={show}
      onMouseLeave={() => {
        cancelClose();
        closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
      }}
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) hide();
      }}
    >
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        onFocus={show}
        onClick={hide}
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
        onClick={(event) => (event.detail === 0 ? setOpen((value) => !value) : show())}
        className="text-ink/70 hover:text-ink ml-0.5 rounded p-1.5"
      >
        <ChevronDown
          aria-hidden="true"
          className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
        />
      </button>
      {open ? (
        // Positioned against the sticky header, so the panel spans the full page width.
        <div
          id="services-menu"
          className="border-line absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-y bg-white shadow-xl shadow-slate-900/10"
        >
          <Container className="py-6">
            <ul className="grid gap-x-8 gap-y-1 lg:grid-cols-2">
              {item.children?.map((entry) => (
                <li key={entry.href}>
                  <MenuEntry entry={entry} onNavigate={hide} />
                </li>
              ))}
            </ul>
            <div className="border-line mt-4 border-t pt-4">
              <Link
                href={item.href}
                onClick={hide}
                className="text-accent hover:text-ink group inline-flex min-h-11 items-center gap-2 px-3 text-sm font-semibold"
              >
                All services
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </Container>
        </div>
      ) : null}
    </div>
  );
}

/** Mobile Services entry: an accordion listing every service area. */
export function MobileServicesMenu({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between">
        <Link
          href={item.href}
          aria-current={active ? "page" : undefined}
          className={cn(
            "block flex-1 rounded-lg px-2 py-3 text-base font-medium",
            active ? "text-accent" : "text-ink",
          )}
        >
          {item.label}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-services"
          aria-label={`${open ? "Hide" : "Show"} ${item.label.toLowerCase()}`}
          onClick={() => setOpen((value) => !value)}
          className="text-ink/70 hover:text-ink flex h-11 w-11 items-center justify-center rounded-lg"
        >
          <ChevronDown
            aria-hidden="true"
            className={cn("h-5 w-5 transition-transform", open && "rotate-180")}
          />
        </button>
      </div>
      {open ? (
        <ul id="mobile-services" className="border-line mb-2 ml-3 border-l pl-3">
          {item.children?.map((entry) => (
            <li key={entry.href}>
              <Link
                href={entry.href}
                className="text-ink hover:bg-surface flex min-h-11 items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium"
              >
                <Icon name={entry.icon} className="text-accent h-4 w-4 shrink-0" />
                {entry.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
