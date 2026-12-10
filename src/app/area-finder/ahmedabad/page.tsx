import { pageMeta } from "@/lib/seo";
import { AreaCityGuide } from "@/components/area-city-guide";

export const metadata = pageMeta({
  title: "Rent in Ahmedabad by Area: 2BHK Rent and Commute | Assetzpro",
  description: "Rent in Ahmedabad by area: compare 21 areas by 2BHK rent, price per sq ft, traffic and minutes to GIFT City, Prahlad Nagar, Gandhinagar, Thaltej and CG Road. Checked 9 December 2026.",
  path: "/area-finder/ahmedabad",
});

export default function Page() {
  return (
    <AreaCityGuide
      city="Ahmedabad"
      path="/area-finder/ahmedabad"
      intro="Ahmedabad's newer jobs cluster along SG Highway and the west, in GIFT City and Gandhinagar, and around CG Road. Here is what each area costs and how far it is from each."
      related={[
        { href: "/area-finder/pune-vs-ahmedabad", title: "Pune vs Ahmedabad", note: "Rent, price and commute side by side." },
        { href: "/area-finder", title: "Area finder", note: "Rank areas against your own workplace, budget and lifestyle." },
        { href: "/real-estate/ahmedabad", title: "Property in Ahmedabad", note: "Flats for rent, lease, buy and sell, with GujRERA checks." },
        { href: "/real-estate/gift-city", title: "GIFT City property", note: "Office space and flats in GIFT City, Gandhinagar." },
      ]}
    />
  );
}
