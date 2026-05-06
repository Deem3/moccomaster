import Link from "next/link";
import Image from "next/image";
import { WaitlistEmailForm } from "@/components/waitlist-email-form";

const legalYear = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle bg-background px-4 py-16 md:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo/Moccamaster-logo-white.png"
                alt="Moccamaster"
                width={168}
                height={26}
                className="h-6 w-auto opacity-95"
              />
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              Premium coffee equipment for spaces that deserve warmth, calm, and
              a little metallic shine.
            </p>
            <div className="mt-6 max-w-sm">
              <p className="text-sm font-medium text-foreground">Newsletter</p>
              <p className="mt-1 text-xs text-muted">
                Launch updates — no spam, unsubscribe anytime.
              </p>
              <div className="mt-4">
                <WaitlistEmailForm
                  source="footer"
                  submitLabel="Subscribe"
                  idPrefix="footer-newsletter"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Explore</p>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-muted">
              <li>
                <Link
                  href="#machines"
                  className="transition hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  Machines
                </Link>
              </li>
              <li>
                <Link
                  href="#cleaning-accessories"
                  className="transition hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  Cleaning & Accessories
                </Link>
              </li>
              <li>
                <Link
                  href="#lids"
                  className="transition hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  Lids
                </Link>
              </li>
              <li>
                <Link
                  href="#filter-brackets"
                  className="transition hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  Filter & Brackets
                </Link>
              </li>
              <li>
                <Link
                  href="#coffee-jugs"
                  className="transition hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  Coffee Jugs
                </Link>
              </li>
              <li>
                <Link
                  href="#other"
                  className="transition hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  Other
                </Link>
              </li>
              <li>
                <Link
                  href="#proof"
                  className="transition hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  Proof
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Social</p>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-muted">
              <li>
                <a
                  href="https://instagram.com"
                  className="transition hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                  rel="noreferrer"
                  target="_blank"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://x.com"
                  className="transition hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                  rel="noreferrer"
                  target="_blank"
                >
                  X / Twitter
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com"
                  className="transition hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                  rel="noreferrer"
                  target="_blank"
                >
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>© {legalYear} Moccamaster. All rights reserved.</p>
          <p className="max-w-prose md:text-right">
            Moccamaster is in preview — commerce flows (payments and fulfillment)
            follow after launch.
          </p>
        </div>
      </div>
    </footer>
  );
}
