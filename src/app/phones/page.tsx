import { pageMetadata } from "@/lib/site-seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/phones");

export default function PhonesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-text)]">
            GOAT COMMS · BUSINESS PHONES
          </p>
          <h1 className="mt-3 text-[28px] font-semibold tracking-[-0.04em] text-[var(--text)] sm:text-[40px]">
            Business VoIP Phone Systems in Grand Rapids
          </h1>

          <div className="mt-6 space-y-5 text-base leading-[1.65] text-[var(--text-2)]">
            <p>
              GOAT Comms helps businesses in Grand Rapids and West Michigan move
              to cloud phones. Talk directly with a local engineer about desk
              phones, desktop and mobile calling apps, and how incoming calls
              should reach your team.
            </p>
            <p>
              Switching providers? We’ll talk through which numbers you want to
              keep, what’s needed to transfer them, and how to plan the cutover.
              Calling apps can give staff another way to answer when the office
              connection goes down, as long as they have a working connection.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact?service=business-phones"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              <span>Request a phone quote</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
            <Link
              href="https://goatportal.com"
              className="inline-flex items-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-2)]"
            >
              PBX User Guide &amp; Portal
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/phones-768.webp"
              srcSet="/images/phones-480.webp 480w, /images/phones-768.webp 768w, /images/phones-1200.webp 1200w"
              sizes="(min-width: 1152px) 520px, (min-width: 1024px) 46vw, calc(100vw - 40px)"
              width={768}
              height={419}
              alt="GOAT Comms Business Phone System"
              className="h-[320px] w-full object-cover sm:h-[440px]"
            />
          </div>
        </div>
      </div>

      <section className="mt-16" aria-labelledby="phone-planning">
        <h2 id="phone-planning" className="text-2xl font-semibold tracking-tight text-[var(--text)]">
          What to bring to a phone-system quote
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-[var(--text-2)]">
          <li>How many people need phones, and at how many locations?</li>
          <li>Which phone numbers should move, and do any lines serve special equipment?</li>
          <li>How should calls be handled during business hours, after hours, and when someone is unavailable?</li>
          <li>Which people need desk phones, calling apps, or both?</li>
        </ul>
        <p className="mt-4 text-base text-[var(--text-2)]">
          We’ll use that information to scope your quote and discuss options for setup and support.
          If the office network needs work first, see our <Link href="/business-it" className="underline">business IT and Wi-Fi services</Link>.
        </p>
      </section>

      {/* Related Phone Links */}
      <div className="mt-16 grid gap-6 sm:grid-cols-2">
        <Link
          href="/contact?service=business-phones"
          className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)]"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-text)]">
            NEW CUSTOMERS
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-[var(--text)]">
            Plan your phone system
          </h2>
          <p className="mt-2 text-base text-[var(--text-2)]">
            Tell us how many people need phones and where they work. We’ll help
            you choose desk phones, mobile apps, or a mix of both.
          </p>
        </Link>

        <Link
          href="https://goatportal.com"
          className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)]"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-text)]">
            EXISTING CUSTOMERS
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-[var(--text)]">
            GOAT Portal &amp; PBX Docs
          </h2>
          <p className="mt-2 text-base text-[var(--text-2)]">
            Access GOAT Comms PBX, Terms &amp; Conditions, and the PBX User
            Guide PDF.
          </p>
        </Link>
      </div>
    </div>
  );
}
