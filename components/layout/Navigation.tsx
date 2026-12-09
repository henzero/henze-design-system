"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Lockup } from "@/components/brand/Logo";
import { Spade, SPADE_PATH } from "@/components/brand/Spade";
import { Close, Menu } from "@/components/ui/Icon";

export type NavItem = { href: string; label: string; /** Catalogue index shown in the mobile menu, e.g. "S.01" */ index?: string };

export const SITE_NAV: NavItem[] = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/*
 * Navigation — 66px Snowflake bar, 1px rule, sticky.
 * ≥768px: lockup left, optional descriptor, links right.
 * <768px: lockup + Menu key; the menu is a full-height ruled index.
 */
export function Navigation({
  items = SITE_NAV,
  descriptor,
}: {
  items?: NavItem[];
  /** Short text beside the logo on wide screens, e.g. "Index 2026" */
  descriptor?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const activeHash = useActiveHash(items);

  const isCurrent = (href: string) =>
    href.startsWith("#") ? activeHash === href : pathname === href || pathname.startsWith(`${href}/`);
  const currentAttr = (href: string) =>
    isCurrent(href) ? (href.startsWith("#") ? ("location" as const) : ("page" as const)) : undefined;

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Keep Tab inside the menu: everything outside the header goes inert.
    const outside = [...document.body.children].filter(
      (el) => !el.contains(buttonRef.current) && el.tagName !== "SCRIPT",
    );
    const siblings = [...(buttonRef.current?.closest("header")?.parentElement?.children ?? [])].filter(
      (el) => el.tagName !== "HEADER",
    );
    const inertEls = [...outside, ...siblings];
    inertEls.forEach((el) => el.setAttribute("inert", ""));
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      inertEls.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-snowflake">
      <a
        href="#main"
        className="spec sr-only bg-blue px-15 py-[11px] text-white focus:not-sr-only focus:absolute focus:top-[11px] focus:left-[11px]"
      >
        Skip to content
      </a>
      <div className="page flex h-nav items-center justify-between gap-22">
        <div className="flex items-center gap-33">
          <Link href="/" aria-label="HENZE, home" className="group -m-[6px] p-[6px]">
            <Lockup size={28} />
          </Link>
          {descriptor ? <span className="spec hidden text-muted lg:inline">{descriptor}</span> : null}
        </div>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-22">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={currentAttr(item.href)}
                  data-active={isCurrent(item.href) || undefined}
                  className="group flex items-center gap-[7px] py-[6px] text-small font-medium tracking-[0.04em] uppercase hover:text-blue data-active:text-blue"
                >
                  <NavSpade />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="-mr-[11px] flex h-[44px] cursor-pointer items-center gap-[10px] px-[11px] text-small font-medium tracking-[0.04em] uppercase md:hidden"
        >
          <span>{open ? "Close" : "Menu"}</span>
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      <div
        id={panelId}
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 top-nav bottom-0 overflow-y-auto border-t border-rule bg-snowflake md:hidden"
      >
        <nav aria-label="Primary" className="page flex min-h-full flex-col pt-22 pb-33">
          <ul className="border-t border-ink">
            {items.map((item, i) => (
              <li key={item.href} className="border-b border-rule">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={currentAttr(item.href)}
                  data-active={isCurrent(item.href) || undefined}
                  className="group flex items-center justify-between gap-15 py-22 text-heading data-active:text-blue"
                >
                  <span className="flex items-center gap-15">
                    <NavSpade size={18} />
                    {item.label}
                  </span>
                  <span className="spec text-muted">{item.index ?? String(i + 1).padStart(2, "0")}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-end justify-between pt-66">
            <span className="spec text-muted">HENZE</span>
            <Spade variant="solid" className="size-[44px]" />
          </div>
        </nav>
      </div>
    </header>
  );
}

/*
 * NavSpade — the spade as live state marker. Hidden at rest, outline on
 * hover/focus, solid when current. Stroke is optically compensated for
 * UI sizes (14–18px); the shape is unchanged.
 */
function NavSpade({ size = 12 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      focusable="false"
      style={{ width: size, height: size }}
      className="shrink-0 text-blue opacity-0 transition-[opacity,fill] duration-(--duration-base) ease-(--ease-out) group-hover:opacity-100 group-focus-visible:opacity-100 group-data-active:opacity-100"
    >
      <path
        d={SPADE_PATH}
        stroke="currentColor"
        strokeWidth={size < 16 ? 20 : 16}
        strokeLinejoin="miter"
        className="fill-transparent transition-[fill] duration-(--duration-base) group-data-active:fill-current"
      />
    </svg>
  );
}

/* Scroll-spy for in-page (#hash) items: the last listed section whose top has passed under the nav. */
function useActiveHash(items: NavItem[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = items
      .filter((i) => i.href.startsWith("#"))
      .map((i) => document.getElementById(i.href.slice(1)))
      .filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = 140; // nav height plus breathing room
      let current: HTMLElement | null = null;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) current = el;
      }
      setActive(current ? `#${current.id}` : null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);
  return active;
}
