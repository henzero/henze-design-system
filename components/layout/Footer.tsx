import Link from "next/link";
import { Lockup } from "@/components/brand/Logo";
import { ArrowUp } from "@/components/ui/Icon";
import { SITE_NAV, type NavItem } from "./Navigation";

/* Contact email is not confirmed yet. Set it here before launch; until then the footer says so. */
export const CONTACT_EMAIL: string | undefined = undefined;

export type SocialLink = { href: string; label: string };

/*
 * Footer — Coco's Black, white type, 1px dark rules. Lockup with the solid
 * submark, primary nav, email, socials, copyright, back to top.
 */
export function Footer({
  items = SITE_NAV,
  socials = [],
  email = CONTACT_EMAIL,
  colophon,
}: {
  items?: NavItem[];
  socials?: SocialLink[];
  email?: string;
  colophon?: string;
}) {
  const year = new Date().getFullYear();
  return (
    <footer className="surface-ink">
      <div className="page pt-66 pb-33">
        <div className="grid-12 gap-y-33">
          <div className="col-span-full lg:col-span-5">
            <Lockup size={34} tone="white" spade="solid" />
          </div>
          <nav aria-label="Footer" className="col-span-2 lg:col-span-2 lg:col-start-7">
            <p className="spec text-muted-dark">Index</p>
            <ul className="mt-15 space-y-[6px]">
              {items.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="link-draw text-small">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 lg:col-span-3">
            <p className="spec text-muted-dark">Contact</p>
            {email ? (
              <a href={`mailto:${email}`} className="link-draw mt-15 inline-block text-small break-all">
                {email}
              </a>
            ) : (
              <p className="spec mt-15 text-muted-dark">Email pending confirmation</p>
            )}
            {socials.length ? (
              <ul className="mt-15 space-y-[6px]">
                {socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="link-draw text-small">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
        <div className="mt-66 flex flex-wrap items-center justify-between gap-15 border-t border-rule-dark pt-15">
          <p className="spec text-muted-dark">
            © {year} HENZE{colophon ? ` — ${colophon}` : ""}
          </p>
          <a href="#top" className="group spec inline-flex items-center gap-[8px] py-[6px] hover:text-white">
            Back to top
            <ArrowUp size={14} className="transition-transform duration-(--duration-base) ease-(--ease-out) group-hover:-translate-y-[2px]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
