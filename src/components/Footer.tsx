import Image from 'next/image';
import Link from 'next/link';
import { services, site, social } from '@/lib/site';
import { editorialPolicyServed, EDITORIAL_POLICY_PATH } from '@/lib/editorial';
import { Facebook, Instagram, Linkedin, Mail, Phone, Pin, Star } from '@/components/icons';
import { DISCLAIMER_HEADING } from '@/components/CorrespondenceDisclaimer';

// Keyed by `social[].icon` in site.ts, so a profile added there renders here with no
// further wiring. Typed against those keys: add a profile with an unknown icon and this
// fails the build rather than rendering a blank chip.
const socialIcons: Record<(typeof social)[number]['icon'], typeof Instagram> = {
  instagram: Instagram,
  facebook: Facebook,
  linkedin: Linkedin,
};

const explore = [
  { label: 'Who We Are', href: '/about' },
  { label: 'Our Team', href: '/team' },
  { label: 'Who We Help', href: '/who-we-help' },
  { label: 'Tour the Facility', href: '/tour' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Footer() {
  // Evaluated at build time — refreshes on every deploy instead of going stale.
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink-900 text-white/70">
      <div className="container-wide grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-20">
        {/* Brand + blurb */}
        <div className="max-w-sm">
          <Image
            src="/brand/logo-white.png"
            alt={site.name}
            width={1804}
            height={461}
            className="h-11 w-auto"
          />
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            {site.name} is a residential mental health center in {site.address.city}, Texas — offering
            expert psychiatric care, dual diagnosis, and detox in a supportive residential setting
            built for lasting stability.
          </p>
          {/*
            FW-18. Now a link to Quality Check, per TJC's display guidance that the Gold Seal should
            let a visitor verify the accreditation. An unverifiable seal is the weakest form of a
            trust signal, and this one appears on all 57 pages.
          */}
          <a
            href={site.jointCommission.qualityCheckUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-fit items-center gap-3 rounded-lg transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-sand-light"
          >
            <Image
              src="/images/gold-seal.png"
              alt="The Joint Commission — National Quality Approval Gold Seal"
              width={80}
              height={80}
              className="h-16 w-16 rounded-full bg-white/95 p-1"
            />
            <span className="text-xs leading-snug text-white/50">
              Accredited by
              <br />
              The Joint Commission
              <br />
              <span className="text-white/35 underline">Verify on Quality Check</span>
            </span>
          </a>
          {/* LegitScript certification seal — markup as issued by LegitScript. Must stay a plain
              <img> hotlinked from static.legitscript.com (allowed in img-src, next.config.mjs). */}
          <a
            href="https://www.legitscript.com/websites/?checker_keywords=fortworthwellness.org"
            target="_blank"
            rel="noopener"
            title="Verify LegitScript Approval for www.fortworthwellness.org"
            className="mt-4 inline-block w-fit rounded-lg transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-sand-light"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://static.legitscript.com/seals/52045272.png"
              alt="Verify Approval for www.fortworthwellness.org"
              width={73}
              height={79}
            />
          </a>
          <p className="mt-5 text-xs text-white/40">
            Established {site.founded} · {site.beds} licensed beds
          </p>

          {/*
            Social profiles. Labelled for screen readers via aria-label rather than visible
            text, so the icon alone has to carry the meaning — hence the real brand marks.
            The chips are 44px, which is the minimum comfortable touch target; the icon
            inside is smaller than the chip so the tap area stays larger than the artwork.
          */}
          <ul className="mt-6 flex items-center gap-3">
            {social.map((s) => {
              const Icon = socialIcons[s.icon];
              return (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`${site.name} on ${s.label}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sand-light"
                  >
                    <Icon width={18} height={18} aria-hidden="true" />
                    {/* Real anchor text for crawlers, which do not read aria-label (audit:
                        "links with no anchor text"). Visually hidden, so the chip is unchanged. */}
                    <span className="sr-only">{`${site.name} on ${s.label}`}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Treatment */}
        <nav aria-label="Treatment">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white">Treatment</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link href="/treatment" className="hover:text-white">
                Overview
              </Link>
            </li>
            {services.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Explore */}
        <nav aria-label="Explore">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white">Explore</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {explore.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className="hover:text-white">
                  {e.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={site.phone.href} className="flex items-start gap-3 hover:text-white" suppressHydrationWarning>
                <Phone width={18} height={18} className="mt-0.5 shrink-0 text-steel-light" />
                <span>
                  <span className="block font-semibold text-white" suppressHydrationWarning>{site.phone.display}</span>
                  <span className="text-xs text-white/50">{site.hours}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-start gap-3 hover:text-white">
                <Mail width={18} height={18} className="mt-0.5 shrink-0 text-steel-light" />
                <span>{site.email}</span>
              </a>
            </li>
            <li>
              <a
                href={site.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-white"
              >
                <Pin width={18} height={18} className="mt-0.5 shrink-0 text-steel-light" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.state} {site.address.zip}
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-white"
              >
                <Star width={18} height={18} className="mt-0.5 shrink-0 text-sand-light" />
                <span>Leave us a Google review</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-wide pb-12">
        <p className="border-t border-white/10 pt-8 text-xs text-white/45">
          <Link href="/terms-of-service/#electronic-communications-disclaimer" className="hover:text-white/80">
            {DISCLAIMER_HEADING}
          </Link>
        </p>
      </div>

      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/45 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy/" className="hover:text-white/80">
              Privacy Policy
            </Link>
            <Link href="/notice-of-privacy-practices/" className="hover:text-white/80">
              Notice of Privacy Practices
            </Link>
            <Link href="/sms-terms/" className="hover:text-white/80">
              SMS Terms
            </Link>
            {/* Withheld in production until the policy is signed off (see `lib/editorial.ts`). */}
            {editorialPolicyServed && (
              <Link href={EDITORIAL_POLICY_PATH} className="hover:text-white/80">
                Editorial Policy
              </Link>
            )}
            <Link href="/terms-of-service/" className="hover:text-white/80">
              Terms of Service
            </Link>
            <span className="text-white/25">
              If you are in crisis, call or text <span className="font-semibold text-white/70">988</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
