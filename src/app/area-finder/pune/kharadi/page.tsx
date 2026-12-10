import { pageMeta } from "@/lib/seo";
import { AreaDeepGuide } from "@/components/area-deep-guide";

export const metadata = pageMeta({
  title: "Kharadi, Pune: Rent, Price and Commute | Assetzpro",
  description: "Kharadi 2BHK rent, price per sq ft and road minutes to Hinjewadi, Magarpatta, Central Pune and PCMC, with the metro plans, checked 9 December 2026.",
  path: "/area-finder/pune/kharadi",
});

export default function Page() {
  return (
    <AreaDeepGuide
      city="Pune"
      area="Kharadi"
      path="/area-finder/pune/kharadi"
      title="Living in Kharadi, Pune: rent, price and commute"
      intro="Kharadi is where many east Pune offices sit, so living here can mean a very short trip to work and a very long one to anywhere in the west. Here is what it costs and how the commute works out."
      local={[
        {
          heading: "The metro is planned, not running",
          body: [
            "The Ramwadi to Wagholi extension of Pune's Line 2 is meant to serve this belt. Pune Metro lists Viman Nagar, Somnath Nagar, Kharadi Bypass, Tulaja Bhavani, Ubale Nagar and Upper Kharadi Road among its 11 stations over 11.63 km. The Union Cabinet approved the work in June 2025.",
            "Tenders were launched in February 2026 and preparatory work, including barricading near Ramwadi, began in September 2026. So it is under construction planning, and no train runs to Kharadi today. If you rent here, plan around the road commute and treat the metro as a possible later benefit, not a promise.",
          ],
          sources: [
            { label: "Pune Metro: Line 2A and 2B stations", url: "https://punemetrorail.org/Line_2a_b.aspx" },
            { label: "Business Standard: Cabinet approves Pune Metro Phase-2", url: "https://www.business-standard.com/india-news/pune-metro-phase-2-approved-it-hubs-chandani-kharadi-wagholi-125062500727_1.html" },
            { label: "The Bridge Chronicle: preparatory work begins (7 Sep 2026)", url: "https://www.thebridgechronicle.com/amp/story/pune/pune-ramwadi-wagholi-metro-extension-work-begins-traffic-concerns-agn97" },
          ],
        },
        {
          heading: "Traffic on Pune–Ahilyanagar Road",
          body: [
            "Kharadi sits on the Pune–Ahilyanagar Road corridor, which local reporting describes as one of the most congested routes in the city, with Viman Nagar, Kharadi and Wagholi all on it. The area finder dataset also rates Kharadi's traffic as High.",
            "The practical point is timing. The dataset's minutes are for a weekday 9:30 am start. If your office hours put you on the road at the peak, test the route yourself at your own time before you sign a lease.",
          ],
          sources: [
            { label: "Punekar News: MahaMetro begins tender process for Ramwadi–Wagholi", url: "https://www.punekarnews.in/?p=227467" },
          ],
        },
      ]}
      suits={[
        "People who work in Kharadi itself or in Magarpatta, which is about 23 minutes away on the dataset's times.",
        "Renters who want a social, well-served area and accept a higher rent than most of east Pune.",
        "Households that can keep to one side of the city, east, for work and daily life.",
      ]}
      think={[
        "Your office is in Hinjewadi or elsewhere in the west: the dataset puts Hinjewadi about 92 minutes away on a weekday morning.",
        "Your budget is under about ₹28,000 for a 2BHK. Typical asking rent starts there, and areas such as Wagholi, Mundhwa or Hadapsar cost less.",
        "You depend on the metro. It is not running to Kharadi yet.",
      ]}
      related={[
        { href: "/area-finder/pune", title: "Rent in Pune by area", note: "All 31 Pune areas with rent, price and commute minutes." },
        { href: "/blog/rent-in-kharadi-vs-magarpatta-pune", title: "Rent in Kharadi vs Magarpatta", note: "Two east Pune areas side by side." },
        { href: "/real-estate/pune", title: "Property in Pune", note: "Flats for rent, lease, buy and sell, with MahaRERA checks." },
      ]}
    />
  );
}
