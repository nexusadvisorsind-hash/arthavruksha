import { pageMeta } from "@/lib/seo";
import { AreaCityGuide } from "@/components/area-city-guide";

export const metadata = pageMeta({
  title: "Rent in Pune by Area: 2BHK Rent and Commute Guide | Assetzpro",
  description: "Rent in Pune by area: compare 31 areas by 2BHK rent, price per sq ft, traffic and minutes to Hinjewadi, Kharadi, Magarpatta, Central Pune and PCMC. Checked 9 December 2026.",
  path: "/area-finder/pune",
});

export default function Page() {
  return (
    <AreaCityGuide
      city="Pune"
      path="/area-finder/pune"
      intro="Pune's jobs sit in a few belts: Hinjewadi and the west, Kharadi and Magarpatta in the east, Central Pune, and Pimpri-Chinchwad. Here is what each area costs and how far it is from each."
      related={[
        { href: "/area-finder", title: "Area finder", note: "Rank areas against your own workplace, budget and lifestyle." },
        { href: "/real-estate/pune", title: "Property in Pune", note: "Flats for rent, lease, buy and sell, with MahaRERA checks." },
        { href: "/blog/leave-and-license-agreement-pune-explained", title: "Rent agreement in Pune", note: "Leave and license, stamp duty and registration." },
      ]}
    />
  );
}
