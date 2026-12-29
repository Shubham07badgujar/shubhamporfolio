import Link from "next/link";
import { profile, hrefOf, isPlaceholder } from "@/data/profile";
import { navItems } from "@/data/navigation";
import { CopyEmail } from "./CopyEmail";

/**
 * The footer leads with the one thing a visitor needs at the end of the page,
 * the email address, then who this is and where to go, and closes on a
 * full-width wordmark cut off by the bottom edge.
 *
 * It sits on a higher layer than the sticky Contact panel above it and carries
 * an opaque background, so scrolling slides it up over that pinned panel. The
 * rounded top edge is what makes it read as a sheet while it does.
 */

const YEAR = 2026;

const pill =
  "inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm transition-colors hover:border-white/30 hover:bg-white/[0.06]";

export function Footer() {
  const { footer, social } = profile;
  const socials = [
    { label: "GitHub", url: social.github },
    { label: "LinkedIn", url: social.linkedin },
  ];

  return (
    <footer className="relative z-10 overflow-hidden rounded-t-[2rem] border-t border-line-strong bg-bg-2 md:rounded-t-[3rem]">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(70% 55% at 15% 100%, rgba(79,140,255,0.16), transparent 70%), radial-gradient(70% 55% at 85% 100%, rgba(162,107,255,0.16), transparent 70%)",
        }}
      />

      <div className="container-x relative pt-14 md:pt-20">
        {/* reach me */}
        <div className="flex flex-col gap-8">
          {!isPlaceholder(social.email) && <CopyEmail email={social.email} />}
          <ul className="flex flex-wrap gap-3" aria-label="Profiles and resume">
            {socials.map((s) => {
              const placeholder = isPlaceholder(s.url);
              return (
                <li key={s.label}>
                  <a
                    href={hrefOf(s.url)}
                    target={placeholder ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-disabled={placeholder}
                    title={placeholder ? `${s.label} — link to be added` : undefined}
                    className={`${pill} ${placeholder ? "text-muted" : "text-fg"}`}
                  >
                    {s.label}
                    <span aria-hidden>↗</span>
                  </a>
                </li>
              );
            })}
            <li>
              <a href={profile.resumeUrl} download className={`${pill} text-fg`}>
                Download Resume
                <span aria-hidden>↓</span>
              </a>
            </li>
          </ul>
        </div>

        {/* who, and where to go */}
        <div className="mt-12 grid gap-12 border-t border-line pt-10 md:mt-14 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-16 md:pt-12">
          <div>
            <Link href="/" className="text-lg font-semibold text-fg" aria-label={`${profile.fullName} — home`}>
              {profile.fullName}
            </Link>
            <p className="mt-1 text-lg text-muted">
              {footer.title.top} · {footer.title.bottom}
            </p>
            <p className="mt-5 max-w-sm leading-relaxed text-muted">{profile.tagline}</p>
            <p className="mt-5 flex items-center gap-2.5 text-sm text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              {footer.status}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-flow-col grid-cols-2 grid-rows-4 gap-x-8 gap-y-1">
              {navItems.map((n) => (
                <li key={n.id}>
                  <Link href={`/${n.href}`} className="inline-block py-1.5 text-lg text-muted transition-colors hover:text-fg">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* base bar */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-sm text-muted md:mt-14">
          <p>
            © {YEAR} {profile.fullName}
          </p>
          <p className="hidden md:block">{footer.stack}</p>
          <div className="flex items-center gap-6">
            <Link href="/quick" className="py-1.5 transition-colors hover:text-fg">
              Quick View
            </Link>
            {/* "#top" is the browser's built-in top-of-page target, so it works on every route */}
            <a href="#top" className="py-1.5 transition-colors hover:text-fg">
              Back to top ↑
            </a>
          </div>
        </div>

        {/* wordmark: SVG so it always spans the column exactly; the viewBox stops
            above the baseline, which is what crops the letters */}
        <svg viewBox="0 0 1000 122" className="mt-8 block w-full select-none md:mt-10" aria-hidden>
          <defs>
            <linearGradient id="footer-wordmark" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="var(--accent)" />
              <stop offset="1" stopColor="var(--accent-2)" />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="150"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fontSize="207"
            fontWeight="700"
            fill="url(#footer-wordmark)"
          >
            {footer.wordmark}
          </text>
        </svg>
      </div>
    </footer>
  );
}
