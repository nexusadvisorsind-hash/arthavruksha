import Link from "next/link";
import { CookieSettingsLink } from "@/components/consent-banner";
import Image from "next/image";
import { PUNE_AREAS, PUNE_AREA_ORDER } from "@/lib/pune-areas";
import { SocialLinks } from "@/components/social-links";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-10">
          <Image
            src="/brand/logo-icon-192.png"
            alt="Assetzpro Services"
            width={56}
            height={56}
            className="mb-4 h-14 w-auto opacity-95"
          />
          <div className="font-heading font-bold text-xl mb-1">
            ASSETZPRO SERVICES
          </div>
          <p className="text-xs font-body text-primary-foreground/70 tracking-wide">
            Property · Mutual Funds · Insurance · Loans
          </p>
          <p className="text-xs font-body text-primary-foreground/60 mt-1">
            Pune &middot; Ahmedabad &middot; GIFT City &middot; Dholera
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="font-heading font-semibold mb-3">Verticals</div>
            <ul className="space-y-0 font-body text-sm text-primary-foreground/75">
              <li><Link href="/real-estate" className="hover:text-accent inline-block py-2">Real Estate</Link></li>
              <li><Link href="/mutual-funds" className="hover:text-accent inline-block py-2">Mutual Funds</Link></li>
              <li><Link href="/insurance" className="hover:text-accent inline-block py-2">Insurance Solutions</Link></li>
              <li><Link href="/loans" className="hover:text-accent inline-block py-2">Loans &amp; Capital</Link></li>
              <li><Link href="/calculators" className="hover:text-accent inline-block py-2">Calculators</Link></li>
              <li><Link href="/area-finder" className="hover:text-accent inline-block py-2">Area Finder</Link></li>
            </ul>
            <div className="font-heading font-semibold mt-6 mb-3">Cities</div>
            <ul className="space-y-0 font-body text-sm text-primary-foreground/75">
              <li><Link href="/pune" className="hover:text-accent inline-block py-2">Pune: all services</Link></li>
              <li><Link href="/ahmedabad" className="hover:text-accent inline-block py-2">Ahmedabad: all services</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-heading font-semibold mb-3">Company</div>
            <ul className="space-y-0 font-body text-sm text-primary-foreground/75">
              <li><Link href="/about-us" className="hover:text-accent inline-block py-2">About</Link></li>
              <li><Link href="/blog" className="hover:text-accent inline-block py-2">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-accent inline-block py-2">Contact</Link></li>
              <li><a href="https://giftcityfunds.in/" target="_blank" rel="noopener" className="hover:text-accent inline-block py-2">GiftCityFunds.in</a></li>
              <li><Link href="/privacy-policy" className="hover:text-accent inline-block py-2">Privacy Policy</Link></li>
              <li><Link href="/terms-of-use" className="hover:text-accent inline-block py-2">Terms of Use</Link></li>
              <li><CookieSettingsLink /></li>
            </ul>
            <div className="font-heading font-semibold mt-6 mb-3">Property pages</div>
            <ul className="space-y-0 font-body text-sm text-primary-foreground/75">
              <li><Link href="/real-estate/pune" className="hover:text-accent inline-block py-2">Pune</Link></li>
              <li><Link href="/real-estate/ahmedabad" className="hover:text-accent inline-block py-2">Ahmedabad</Link></li>
              <li><Link href="/real-estate/gift-city" className="hover:text-accent inline-block py-2">GIFT City</Link></li>
              <li><Link href="/real-estate/dholera" className="hover:text-accent inline-block py-2">Dholera</Link></li>
            </ul>
            <div className="font-heading font-semibold mt-6 mb-3">Pune areas</div>
            <ul className="space-y-0 font-body text-sm text-primary-foreground/75">
              {PUNE_AREA_ORDER.map((s) => (
                <li key={s}><Link href={`/real-estate/pune/${s}`} className="hover:text-accent inline-block py-2">{PUNE_AREAS[s].name}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <div className="font-heading font-semibold mb-3">Direct Channels</div>
            <p className="font-body text-sm text-primary-foreground/75">info@assetzpro.com</p>
            <p className="font-body text-sm text-primary-foreground/75">
              Call or WhatsApp:{" "}
              <a href="tel:+919022958266" className="hover:text-accent inline-block py-2">+91 90229 58266</a>
            </p>
            <p className="font-body text-sm text-primary-foreground/75">
              Pavan Vatyani (Real Estate &amp; Digital):{" "}
              <a href="tel:+919022958266" className="hover:text-accent inline-block py-2">+91 90229 58266</a>
              {" "}·{" "}
              <a href="mailto:pavan@assetzpro.com" className="hover:text-accent inline-block py-2">pavan@assetzpro.com</a>
            </p>
            <p className="font-body text-sm text-primary-foreground/75">
              Anup Vatyani (Mutual Funds &amp; Regulatory):{" "}
              <a href="tel:+919537533533" className="hover:text-accent inline-block py-2">+91 95375 33533</a>
              {" "}·{" "}
              <a href="mailto:anup@assetzpro.com" className="hover:text-accent inline-block py-2">anup@assetzpro.com</a>
            </p>
            <p className="font-body text-sm text-primary-foreground/75 mt-2">
              Pune: Amanora Park Town, Hadapsar, Pune, Maharashtra 411028
            </p>
            <p className="font-body text-sm text-primary-foreground/75">
              Ahmedabad: CG Road, Ahmedabad, Gujarat 380009
            </p>
            <p className="font-body text-sm text-primary-foreground/75 mt-2">Meetings by appointment in Pune and Ahmedabad</p>
            <SocialLinks tone="dark" className="mt-4" />
          </div>
        </div>

        <div className="border-t border-primary-foreground/15 pt-8 space-y-5">
          <div className="font-heading font-semibold text-sm tracking-wide text-primary-foreground/90">
            REGULATORY DISCLOSURES &amp; REGISTRATIONS
          </div>

          <div className="space-y-1">
            <p className="font-body text-xs text-primary-foreground/80">
              <strong className="text-primary-foreground">Real Estate:</strong> MahaRERA Registration No: A52100037796 (Pavan Vatyani) | Gujarat RERA Registration No: AG/AHMEDABAD/AHMEDABAD CITY/A403336/200529 (Anup Vatyani).
            </p>
            <p className="font-body text-xs text-primary-foreground/70">
              Projects presented are restricted to registered entities under respective state authorities.
            </p>
          </div>

          <div className="space-y-1">
            <p className="font-body text-xs text-primary-foreground/80">
              <strong className="text-primary-foreground">Mutual Funds:</strong> AMFI Registration Number (ARN): 106715 | AMFI-Registered Mutual Fund Distributor (Anup Vatyani).
            </p>
            <p className="font-body text-xs text-primary-foreground/70">
              Mutual Fund investments are subject to market risks, read all scheme related documents carefully.
            </p>
          </div>

          <div className="space-y-1">
            <p className="font-body text-xs text-primary-foreground/80">
              <strong className="text-primary-foreground">Insurance &amp; Credit:</strong> Individual Insurance Agent, IRDAI (Menka Motwani, Agency Code BK0222) &amp; Individually Empanelled Bank Loan DSA.
            </p>
            <p className="font-body text-xs text-primary-foreground/70">
              Insurance is the subject matter of solicitation.
            </p>
          </div>

          <div className="space-y-1">
            <p className="font-body text-xs text-primary-foreground/80">
              <strong className="text-primary-foreground">Legal Status:</strong> Assetzpro Services is a brand under which individually
              registered/licensed professionals operate as intermediaries/distributors. All AMFI, MahaRERA, GujRERA and IRDAI
              registrations referenced above are held in the individual&apos;s name, not the firm&apos;s. No
              fee-based investment advisory or portfolio management services are rendered under SEBI (IA) Regulations.
            </p>
          </div>

          <p className="font-body text-xs text-primary-foreground/50 pt-4 border-t border-primary-foreground/10">
            © {new Date().getFullYear()} Assetzpro Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
