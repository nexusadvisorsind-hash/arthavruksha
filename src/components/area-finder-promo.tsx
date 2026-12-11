import Link from "next/link";
import { AREAS } from "@/lib/lifemove/data";

const PUNE = AREAS.filter((a) => a.city === "Pune").length;
const AMD = AREAS.filter((a) => a.city === "Ahmedabad").length;

/** A secondary call to action beside the property enquiry form: the area finder, scoped to the city on the page. */
export function AreaFinderPromo({ city }: { city?: "Pune" | "Ahmedabad" }) {
  const browse = city === "Pune" ? { href: "/area-finder/pune", label: `Browse all ${PUNE} Pune areas` } : city === "Ahmedabad" ? { href: "/area-finder/ahmedabad", label: `Browse all ${AMD} Ahmedabad areas` } : { href: "/area-finder/pune-vs-ahmedabad", label: "Compare Pune and Ahmedabad" };
  return (
    <aside aria-labelledby="area-finder-promo" className="rounded-2xl border border-white/15 bg-white/5 p-5 md:p-6">
      <h2 id="area-finder-promo" className="font-heading font-semibold text-lg text-white mb-2">Not sure which area to choose?</h2>
      <p className="font-body text-sm text-white/85 leading-relaxed mb-4">
        Answer about nine questions in three minutes. The Area Finder ranks areas by your workplace, rent budget and commute. Nothing is stored.
      </p>
      <p className="font-body text-xs text-white/75 mb-4">{PUNE + AMD} areas in Pune and Ahmedabad, with 2BHK rent, price per sq ft and road minutes to the main workplace areas.</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        <Link href="/area-finder" className="inline-flex min-h-12 items-center rounded-lg bg-accent px-5 font-body text-sm font-semibold text-accent-foreground hover:bg-accent/90">
          Find your area
        </Link>
        <Link href={browse.href} className="inline-flex min-h-11 items-center font-body text-sm text-white underline underline-offset-2 hover:text-accent">{browse.label}</Link>
      </div>
    </aside>
  );
}
