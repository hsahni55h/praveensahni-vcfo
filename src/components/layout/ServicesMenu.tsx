"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { NavColumn, NavItem } from "@content/site";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

// Grace period so the menu survives the pointer moving from "Services" into the panel.
const CLOSE_DELAY_MS = 150;

/** One track: its title links to the track section, then each category and its services. */
function MenuColumn({ column, onNavigate }: { column: NavColumn; onNavigate: () => void }) {
  return (
    <div className="min-w-0">
      <Link
        href={column.href}
        onClick={onNavigate}
        className="text-ink hover:text-accent group inline-flex min-h-11 items-center gap-2 text-base font-semibold"
      >
        {column.label}
        <ArrowRight
          aria-hidden="true"
          className="text-accent h-4 w-4 transition-transform group-hover:translate-x-0.5"
        />
      </Link>
      <div className="mt-3 grid gap-x-8 gap-y-6 xl:grid-cols-2">
        {column.groups.map((group) => (
          <div key={group.href}>
            <Link
              href={group.href}
              onClick={onNavigate}
              className="text-accent hover:text-ink text-xs font-semibold tracking-widest uppercase"
            >
              {group.label}
            </Link>
            <ul className="mt-2 space-y-0.5">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    className="text-ink/80 hover:text-ink hover:bg-surface -mx-2 block rounded-lg px-2 py-1.5 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Desktop Services item: opens a full-width panel listing both tracks and every service. */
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
          <Container className="grid gap-10 py-8 lg:grid-cols-2 lg:gap-0">
            {item.children?.map((column, index) => (
              <div
                key={column.href}
                className={cn(
                  index > 0 && "lg:border-line lg:border-l lg:pl-10",
                  index === 0 && "lg:pr-10",
                )}
              >
                <MenuColumn column={column} onNavigate={hide} />
              </div>
            ))}
          </Container>
        </div>
      ) : null}
    </div>
  );
}

/** Mobile Services entry: an accordion of tracks, each opening to its categories and services. */
export function MobileServicesMenu({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const [openTrack, setOpenTrack] = useState<string | null>(null);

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
          {item.children?.map((column) => {
            const expanded = openTrack === column.href;
            const panelId = `mobile-track-${column.href.split("#")[1]}`;
            return (
              <li key={column.href}>
                <div className="flex items-center justify-between">
                  <Link
                    href={column.href}
                    className="text-ink block flex-1 rounded-lg px-2 py-3 text-sm font-semibold"
                  >
                    {column.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    aria-label={`${expanded ? "Hide" : "Show"} ${column.label} services`}
                    onClick={() => setOpenTrack(expanded ? null : column.href)}
                    className="text-ink/70 hover:text-ink flex h-11 w-11 items-center justify-center rounded-lg"
                  >
                    <ChevronDown
                      aria-hidden="true"
                      className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")}
                    />
                  </button>
                </div>
                {expanded ? (
                  <div id={panelId} className="pb-2 pl-2">
                    {column.groups.map((group) => (
                      <div key={group.href} className="mt-2">
                        <Link
                          href={group.href}
                          className="text-accent flex min-h-11 items-center px-2 text-xs font-semibold tracking-widest uppercase"
                        >
                          {group.label}
                        </Link>
                        <ul>
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                className="text-muted hover:text-ink flex min-h-11 items-center rounded-lg px-2 text-sm"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </>
  );
}
