import type { Faq } from "@/components/seo/faq-section";
import { PUNE_AREAS, type PuneAreaSlug } from "@/lib/pune-areas";
import { factsFor } from "@/lib/area-facts";

/**
 * Exact-search pages: /real-estate/pune/[area]/[kind]-for-[mode]
 * e.g. /real-estate/pune/amanora/flat-for-rent
 *
 * Each page carries its own area text, checklist and questions. No listings, prices or
 * rents are shown or implied, because none are held to display.
 */
export type Kind = "flat" | "office" | "shop" | "commercial";
export type Mode = "rent" | "sale";
export type BhkSlug = "1-bhk-flat" | "2-bhk-flat" | "3-bhk-flat";
export type TypeSlug =
  | `${"flat" | "office" | "shop"}-for-${Mode}`
  | "commercial-space-for-lease"
  | "commercial-space-for-sale";
export type IntentSlug = TypeSlug | BhkSlug;

export const INTENT_ORDER: IntentSlug[] = [
  "flat-for-rent",
  "flat-for-sale",
  "office-for-rent",
  "office-for-sale",
  "shop-for-rent",
  "shop-for-sale",
  "commercial-space-for-lease",
  "commercial-space-for-sale",
];

/** Areas that have intent pages (phase 1). */
/** Areas that have hand-written intent pages. Other areas keep their single area page. */
export const CORE_AREAS: PuneAreaSlug[] = ["amanora", "magarpatta", "kharadi", "hadapsar"];
export const INTENT_AREAS: PuneAreaSlug[] = [
  ...CORE_AREAS,
  "viman-nagar",
  "kalyani-nagar",
  "mundhwa",
  "koregaon-park",
  "koregaon-park-annexe",
];
/** Areas people search all the time get every property type. The others get the four types with real search demand. */
export const FOCUS_INTENTS: IntentSlug[] = ["flat-for-rent", "flat-for-sale", "commercial-space-for-lease", "commercial-space-for-sale"];
/**
 * Which pages are offered to Google. Every page stays live and linked for visitors, but a page is only
 * indexed when it has real search demand or carries facts that only Assetzpro can supply. Pages left out
 * carry "noindex, follow" and are missing from the sitemap, so the number of near-similar pages that
 * Google sees stays small. Filling AREA_FACTS for a page turns its indexing on automatically.
 */
const INDEXED_CORE: IntentSlug[] = ["flat-for-rent", "flat-for-sale", "office-for-rent", "commercial-space-for-lease", "commercial-space-for-sale"];
const INDEXED_OTHER: IntentSlug[] = ["flat-for-rent", "flat-for-sale"];
export function isIndexable(area: PuneAreaSlug, intent: IntentSlug): boolean {
  if (factsFor(area, intent)) return true;
  return (CORE_AREAS.includes(area) ? INDEXED_CORE : INDEXED_OTHER).includes(intent);
}
export function intentsFor(area: PuneAreaSlug): IntentSlug[] {
  return CORE_AREAS.includes(area) ? INTENT_ORDER : FOCUS_INTENTS;
}

export function isBhk(slug: string): slug is BhkSlug {
  return /^[123]-bhk-flat$/.test(slug);
}

export function parseIntent(slug: string): { kind: Kind; mode: Mode } | null {
  if (slug === "commercial-space-for-lease") return { kind: "commercial", mode: "rent" };
  if (slug === "commercial-space-for-sale") return { kind: "commercial", mode: "sale" };
  const m = /^(flat|office|shop)-for-(rent|sale)$/.exec(slug);
  return m ? { kind: m[1] as Kind, mode: m[2] as Mode } : null;
}

export const KIND_LABEL: Record<Kind, { noun: string; plural: string; heading: string }> = {
  flat: { noun: "flat", plural: "flats", heading: "Flat" },
  office: { noun: "office", plural: "offices", heading: "Office" },
  shop: { noun: "shop", plural: "shops", heading: "Shop" },
  commercial: { noun: "commercial space", plural: "commercial spaces", heading: "Commercial space" },
};

export const INTENT_LABEL: Record<IntentSlug, string> = {
  "flat-for-rent": "Flat for rent",
  "flat-for-sale": "Flat for sale",
  "office-for-rent": "Office for rent",
  "office-for-sale": "Office for sale",
  "shop-for-rent": "Shop for rent",
  "shop-for-sale": "Shop for sale",
  "commercial-space-for-lease": "Commercial space for lease",
  "commercial-space-for-sale": "Commercial space for sale",
  "1-bhk-flat": "1 BHK flat",
  "2-bhk-flat": "2 BHK flat",
  "3-bhk-flat": "3 BHK flat",
};

type AreaIntentCopy = {
  short: string; // used in titles and headings: "Amanora"
  full: string; // "Amanora Park Town"
  local: Record<Base, Record<Mode, string>>;
  hubs: string[]; // commercial places people ask about
  specific: Record<Base, { q: string; rent: string; sale: string }>;
};
type Base = "flat" | "office" | "shop";

export const AREA_COPY: Partial<Record<PuneAreaSlug, AreaIntentCopy>> = {
  amanora: {
    short: "Amanora",
    full: "Amanora Park Town",
    hubs: ["The township's mall and retail streets", "Magarpatta City, a short distance away", "Commercial buildings in Hadapsar"],
    local: {
      flat: {
        rent: "Tenants in Amanora Park Town are mostly families and working professionals who want a township with a mall, schools and open grounds inside one campus, and a short ride to Magarpatta, Hadapsar and Kharadi. Compare towers on floor, facing, building age, parking and monthly maintenance, because two flats with the same BHK can feel very different. Owners who want to let a flat can share the tower, size and expected rent.",
        sale: "Buyers in Amanora Park Town usually compare resale flats tower by tower. Ask for the sale deed, society NOC, latest tax receipt and details of any loan on the flat, and compare the floor, facing, parking and maintenance with similar flats in the same township. Owners who want to sell can share the tower, size and expected price for a buyer match.",
      },
      office: {
        rent: "Amanora is mainly residential, so offices nearby are usually small: consulting rooms, start-ups and service businesses that want staff close to home. Magarpatta City and the commercial buildings of Hadapsar are a short distance away, so compare space across the three areas, and ask about carpet area, access hours, parking and the permitted use.",
        sale: "An office purchase near Amanora usually suits a professional or small business that wants its own space instead of paying rent. Check that the unit is approved for office use, compare the carpet and built-up area, and ask for the title papers, the occupation certificate and any dues to the building before you pay a booking amount.",
      },
      shop: {
        rent: "Shops serving a large township depend on where the unit sits: inside the campus, on a main road or on a quiet lane. Compare frontage, visibility, parking, the permitted use and who pays maintenance, and look at which businesses already operate nearby so that your shop does not compete with a better-placed neighbour.",
        sale: "A shop purchase near Amanora is a long-term decision, so ask who the current tenant is, what rent is paid and when the agreement ends. Check the approved use, the frontage and signage rights, the property tax record and the title papers, and compare the price with similar units in the same lane.",
      },
    },
    specific: {
      flat: {
        q: "Which towers in Amanora Park Town should I look at?",
        rent: "That depends on budget, floor and flat size. Share the numbers and matching towers are shortlisted. Compare floor, facing, parking and maintenance within the same tower before you decide.",
        sale: "That depends on budget, floor and flat size. Share the numbers and matching towers are shortlisted. For each flat, compare the price with similar flats in the same tower and check the documents.",
      },
      office: {
        q: "Is there office space near Amanora Park Town?",
        rent: "Small offices and consulting rooms are asked for here, and larger space is usually found in nearby Magarpatta City and Hadapsar. Share the size and budget and options across the three areas are shortlisted.",
        sale: "Small commercial units are found in and around the township, and larger units in nearby Magarpatta City and Hadapsar. Share the size and budget and matching units are shortlisted, subject to availability.",
      },
      shop: {
        q: "Does the position of a shop in Amanora Park Town matter?",
        rent: "Yes. A shop inside the campus, on a main road or on a quiet lane gets very different footfall. Visit at your trading hours and compare frontage and parking before you agree the rent.",
        sale: "Yes. Footfall differs between a shop inside the campus, on a main road and on a quiet lane, which affects both the rent it can earn and its resale value. Compare similar units in the same lane.",
      },
    },
  },

  magarpatta: {
    short: "Magarpatta",
    full: "Magarpatta City",
    hubs: ["Cybercity, the IT and office park inside the township", "Destination Centre and other commercial buildings", "Shops and retail inside the township"],
    local: {
      flat: {
        rent: "Magarpatta City is an integrated township in Hadapsar with residential societies, offices, shops, schools and green spaces in one campus. Tenants who work in Cybercity often choose it to keep the journey short. Societies differ in age, size and rules, so compare the society and the exact flat on floor, parking, power backup and maintenance, and check early whether the society asks for a copy of the agreement and identity papers.",
        sale: "Magarpatta City resale flats are usually compared society by society. Ask for the sale deed, society NOC, latest tax receipt and any loan details, and compare the flat's floor, size and maintenance with others in the same society. Owners who want to sell can share the society, size and expected price.",
      },
      office: {
        rent: "Cybercity, the IT and office park inside Magarpatta City, and commercial buildings such as Destination Centre add office space to the township. Compare the carpet and built-up areas, parking, internet options, access hours, the lock-in and the yearly increase, and agree who pays for fit-out and what happens to it when the lease ends.",
        sale: "Buying an office in or near Magarpatta City suits a business that wants a permanent address close to the township's workforce. Check the approved use, the carpet and built-up area, the occupation certificate and dues to the building, and ask whether a tenant is already in the unit and on what terms.",
      },
      shop: {
        rent: "Shops in Magarpatta City serve residents and office staff inside the township, so footfall follows the daily routine of the campus. Compare the position, frontage, parking and permitted use, and ask the society or building about rules on signage, trading hours and the kind of business allowed.",
        sale: "A shop purchase in Magarpatta City depends on the position within the township and on the rules of the society or building. Check the approved use, signage and trading rules, the current tenant and rent, the property tax record and the title papers before you pay a booking amount.",
      },
    },
    specific: {
      flat: {
        q: "How do I choose a society in Magarpatta City?",
        rent: "Compare societies on age, size, tenant rules, parking and maintenance, not only on rent, and test the real travel time to your workplace. Share your needs and matching societies are shortlisted.",
        sale: "Compare societies on age, size, parking, maintenance and the price of similar flats in the same society, and check the documents for the exact flat. Share your needs and matching societies are shortlisted.",
      },
      office: {
        q: "Can a flat in Magarpatta City be used as an office?",
        rent: "Usually not. Societies often do not allow business use, so confirm the permitted use in writing. Offices are normally taken in commercial buildings such as those in Cybercity and Destination Centre.",
        sale: "Usually not. Societies often do not allow business use, so a purchase for office use should be a unit approved as commercial. Confirm the approved use before you pay a booking amount.",
      },
      shop: {
        q: "Who decides what business a shop in Magarpatta City can run?",
        rent: "The approved use of the unit and the rules of the society or building both matter. Ask for the permitted use and any signage or timing rules in writing before you pay a deposit.",
        sale: "The approved use of the unit and the rules of the society or building both matter. Ask for them in writing, because they affect who can rent the shop later and what it can earn.",
      },
    },
  },

  kharadi: {
    short: "Kharadi",
    full: "Kharadi",
    hubs: ["EON IT Park", "World Trade Center Pune", "Business parks and commercial buildings"],
    local: {
      flat: {
        rent: "Kharadi is a main IT and office area on the east side of Pune, off Nagar Road, close to EON IT Park and World Trade Center Pune, so rental demand follows the office workforce. Compare 1, 2 and 3 BHK flats on the real travel time at your usual hour, the building's age, parking and maintenance, as newer projects, construction and road works are common.",
        sale: "Many buyers in Kharadi look at newer projects as well as resale flats. For a project, check the MahaRERA registration, the promised possession date and the quality of the surroundings. For a resale flat, ask for the sale deed, society NOC, latest tax receipt and loan details.",
      },
      office: {
        rent: "Kharadi's business parks and commercial buildings, including EON IT Park and World Trade Center Pune, draw companies that want staff close to the IT cluster. Ask for the carpet area, parking, power backup, internet options and lock-in, and agree the yearly increase and fit-out terms in writing.",
        sale: "Buying an office in Kharadi suits a business that wants to own space near the IT parks. Confirm the approved use, the carpet and built-up area, parking, the occupation certificate and building dues, and ask whether the unit is already let and on what terms.",
      },
      shop: {
        rent: "Shops in Kharadi mostly serve the residential projects and the office crowd, so lunchtime and evening footfall matters. Compare frontage, visibility, parking and the permitted use, and check who pays maintenance and whether GST applies to the rent.",
        sale: "A shop purchase in Kharadi often depends on the surrounding residential projects and the office crowd. Check the approved use, the current tenant and rent, the title papers, the property tax record and whether GST or other charges apply before paying a booking amount.",
      },
    },
    specific: {
      flat: {
        q: "Is Kharadi only for people who work in IT?",
        rent: "No. Many tenants work elsewhere, but the area suits people who want to be near the IT parks and business centres. Test the route to your own workplace at your usual hour before you decide.",
        sale: "No. Many buyers live here for other reasons, but demand follows the IT parks and business centres. Compare a project's possession date and RERA status, and check the surroundings on the actual street.",
      },
      office: {
        q: "Are offices in Kharadi only in IT parks?",
        rent: "No. Besides the large business parks, there are smaller offices in commercial buildings. Share the size, budget and number of people and matching options are shortlisted.",
        sale: "No. Besides the large business parks, there are smaller units in commercial buildings. Share the size and budget and matching units are shortlisted, subject to availability.",
      },
      shop: {
        q: "What kind of shops do well in Kharadi?",
        rent: "That depends on the exact spot. Food, daily needs and services near residential projects and office clusters are typical asks. Visit at lunchtime and in the evening to judge footfall before you commit.",
        sale: "That depends on the exact spot. Units near residential projects and office clusters are typical asks. Visit at lunchtime and in the evening to judge footfall, and compare similar shops on the same stretch.",
      },
    },
  },

  hadapsar: {
    short: "Hadapsar",
    full: "Hadapsar",
    hubs: ["Commercial buildings along Solapur Road", "Hadapsar Industrial Estate", "Shops on the main roads"],
    local: {
      flat: {
        rent: "Hadapsar is a long-established part of east Pune along Solapur Road, with older societies, newer projects and township flats side by side, so the exact building and street matter more than the area name. Tenants often want a short commute to Magarpatta, Kharadi or the industrial estate; test the route at your usual hour.",
        sale: "Hadapsar has everything from older societies to new projects. For a project, compare possession date and MahaRERA status with the brochure. For a resale flat, ask for the sale deed, society NOC, latest tax receipt and loan details, and compare the price with similar flats on the same street.",
      },
      office: {
        rent: "Offices in Hadapsar are mostly small and mid-sized units in commercial buildings along Solapur Road and the roads around it, close to Hadapsar Industrial Estate. Compare access for staff and customers, parking, the permitted use, the lock-in and the maintenance before you sign.",
        sale: "Buying an office in Hadapsar suits a business that wants a fixed base on Solapur Road or near the industrial estate. Check the approved use, the carpet and built-up area, the occupation certificate, building dues and the title papers, and ask whether the unit is already let.",
      },
      shop: {
        rent: "Shops along Hadapsar's main roads depend on frontage, footfall and parking. Compare how visible the shop is from the road, whether customers can park, and the permitted use, and check the lock-in, the yearly increase, the deposit and who pays maintenance and property tax.",
        sale: "A shop purchase in Hadapsar depends heavily on the road and the frontage. Ask who the current tenant is and what rent is paid, check the approved use, signage rights, the property tax record and the title papers, and compare the price with similar shops on the same stretch.",
      },
    },
    specific: {
      flat: {
        q: "Does Hadapsar include Magarpatta and Amanora?",
        rent: "Both townships sit within the wider Hadapsar area, so flats there are also shortlisted if they match. Share your budget and size, and say whether you want a township or a regular society.",
        sale: "Both townships sit within the wider Hadapsar area, so flats there are also shortlisted if they match. Share your budget and size, and say whether you want a township or a regular society.",
      },
      office: {
        q: "Is Hadapsar a good location for a small office?",
        rent: "Many small businesses choose it for access from several parts of east Pune. Test the travel time for your staff and customers at your usual hours, and compare parking before you decide.",
        sale: "Many small businesses choose it for access from several parts of east Pune. Test the travel time for staff and customers, compare parking, and check the documents for the exact unit.",
      },
      shop: {
        q: "What should I look at first in a Hadapsar shop?",
        rent: "Frontage and visibility from the road, parking for customers and the permitted use. Visit at your trading hours and compare similar shops on the same stretch.",
        sale: "Frontage and visibility from the road, parking for customers, the current tenant and the title papers. Compare similar shops on the same stretch before you decide.",
      },
    },
  },
};

/** Checklist per property type and mode. */
export const CHECKS: Record<TypeSlug, { heading: (a: string) => string; items: string[] }> = {
  "flat-for-rent": {
    heading: (a) => `What to check before renting a flat in ${a}`,
    items: [
      "Ask what the monthly maintenance covers and who pays it, and whether the society has rules for tenants.",
      "Match the name on the ownership papers to the person who signs the agreement.",
      "Confirm parking, power backup and lift access for the specific building and floor.",
      "Agree the deposit, how it is refunded and the notice period, and get them in writing.",
      "Pay by bank transfer and keep a receipt for every amount.",
    ],
  },
  "flat-for-sale": {
    heading: (a) => `What to check before buying a flat in ${a}`,
    items: [
      "Ask for the sale deed, society NOC, latest property tax receipt and a maintenance dues certificate.",
      "Ask whether a loan is running on the flat and how it will be closed at sale.",
      "For a project, check the MahaRERA registration and the promised possession date.",
      "Compare the price with similar flats in the same building before you negotiate.",
      "Keep every amount agreed in writing and pay by bank transfer against a receipt.",
    ],
  },
  "office-for-rent": {
    heading: (a) => `What to check before taking an office on rent in ${a}`,
    items: [
      "Confirm the approved use of the unit and what the quoted area includes, carpet or built-up.",
      "Ask for the lock-in period, notice period and the yearly increase in writing.",
      "Ask whether GST applies to the rent and who pays maintenance, parking and power.",
      "Agree who pays for fit-out and what happens to it when the lease ends.",
      "Check access hours, parking and internet options for your staff and visitors.",
    ],
  },
  "office-for-sale": {
    heading: (a) => `What to check before buying an office in ${a}`,
    items: [
      "Check the title papers and that the unit is approved for office use.",
      "Compare the carpet and built-up area with what you are paying for.",
      "Ask for the occupation certificate and any dues to the building or society.",
      "Ask whether a tenant is in the unit, and get the agreement, rent and end date.",
      "Ask a chartered accountant or lawyer about GST, stamp duty and registration costs for your case.",
    ],
  },
  "shop-for-rent": {
    heading: (a) => `What to check before taking a shop on rent in ${a}`,
    items: [
      "Visit at your trading hours to judge footfall, frontage and visibility.",
      "Confirm the permitted use, signage rights and any licences your business needs.",
      "Ask for the lock-in, the yearly increase and the deposit refund terms in writing.",
      "Ask whether GST applies to the rent and who pays maintenance and property tax.",
      "Check parking for customers and deliveries.",
    ],
  },
  "commercial-space-for-lease": {
    heading: (a) => `What to check before leasing commercial space in ${a}`,
    items: [
      "Confirm the approved use of the unit and what the quoted area includes, carpet or built-up.",
      "Ask for the lock-in period, notice period and the yearly increase in writing.",
      "Ask whether GST applies to the rent and who pays maintenance, parking, power and property tax.",
      "Agree who pays for fit-out and what happens to it when the lease ends.",
      "Check access hours, parking, signage rights and internet options for your staff and customers.",
    ],
  },
  "commercial-space-for-sale": {
    heading: (a) => `What to check before buying commercial space in ${a}`,
    items: [
      "Check the title papers and that the unit is approved for the use you plan, office or retail.",
      "Compare the carpet and built-up area with what you are paying for.",
      "Ask for the occupation certificate, the property tax record and any dues to the building.",
      "If the unit is let, ask for the agreement, rent, lock-in and end date, and confirm the tenant will continue.",
      "Ask a chartered accountant or lawyer about GST, stamp duty and registration costs for your case.",
    ],
  },
  "shop-for-sale": {
    heading: (a) => `What to check before buying a shop in ${a}`,
    items: [
      "Check the title papers and that the shop is approved for retail use.",
      "If it is let, ask for the agreement, rent, lock-in and end date, and confirm the tenant will continue.",
      "Ask for the property tax record, the occupation certificate and any dues.",
      "Check frontage, signage rights and parking, and compare with similar shops on the same stretch.",
      "Ask a chartered accountant or lawyer about GST, stamp duty and registration costs for your case.",
    ],
  },
};

/** Short steps per mode, shown as "How it works". */
export const STEPS: Record<Mode, { title: string; body: string }[]> = {
  rent: [
    { title: "Share your requirement", body: "Message the size, budget, move-in date and any must-haves on WhatsApp or the enquiry form." },
    { title: "Get a shortlist", body: "Matching options are lined up, subject to availability. Nothing is shown that is not actually available." },
    { title: "Visit by appointment", body: "Visits are fixed at a time that suits you and the owner." },
    { title: "Agree the terms in writing", body: "Deposit, rent, lock-in and notice period go into the agreement, which is normally registered in Maharashtra." },
  ],
  sale: [
    { title: "Share your requirement", body: "Message the size, budget, possession timeline and any must-haves on WhatsApp or the enquiry form." },
    { title: "Get a shortlist", body: "Matching options are lined up, subject to availability. Nothing is shown that is not actually available." },
    { title: "Check the documents", body: "Title papers, society NOC, tax receipts and loan details are checked before you pay a booking amount." },
    { title: "Agree and register", body: "Price, payment schedule and possession date go into a written agreement, followed by registration." },
  ],
};

/** Generic questions per type and mode. {A} is replaced with the area name. */
const GENERIC: Record<TypeSlug, { q: string; a: string }[]> = {
  "flat-for-rent": [
    { q: "How is a flat rental agreement done in {A}?", a: "A residential rental in Maharashtra is usually documented as a leave and license agreement, which is normally registered. Check the current registration and stamp duty rules with the registration department or a lawyer, and keep every amount in writing." },
    { q: "What should I share to get matching flats in {A}?", a: "The number of bedrooms, budget, furnishing preference, move-in date and who will live there. With those, matching flats are shortlisted, subject to availability." },
    { q: "Do I pay to enquire about a flat for rent in {A}?", a: "No. Enquiring is free, and any brokerage is agreed in writing before work starts." },
  ],
  "flat-for-sale": [
    { q: "What documents should I ask for when buying a flat in {A}?", a: "For a resale flat, ask for the sale deed, society NOC, latest property tax receipt, a maintenance dues certificate and details of any loan. For a project, check the MahaRERA registration." },
    { q: "How do I check a project's RERA registration?", a: "Search the project on the MahaRERA website and compare the registered details with the brochure. The RERA check guide on this site explains the steps." },
    { q: "Can I sell my flat in {A} through Assetzpro?", a: "Yes. Share the society, size, floor and expected price. Interested buyers are matched, subject to demand, and brokerage is agreed in writing before work starts." },
  ],
  "office-for-rent": [
    { q: "What lease terms should I agree for an office in {A}?", a: "Agree the lock-in, notice period, yearly increase, deposit, maintenance, fit-out rules and what happens to fit-out at the end. Commercial space is usually documented as a lease or a leave and license, so check which applies and whether it must be registered." },
    { q: "What should I share to get matching offices in {A}?", a: "The size in square feet, budget, number of people, parking needs and start date. With those, matching offices are shortlisted, subject to availability." },
    { q: "Do I pay to enquire about an office for rent in {A}?", a: "No. Enquiring is free, and any brokerage is agreed in writing before work starts." },
  ],
  "office-for-sale": [
    { q: "What should I check before buying an office in {A}?", a: "The title papers, approved use, carpet and built-up area, occupation certificate, building dues and whether a tenant is already in the unit." },
    { q: "Do GST and stamp duty apply to an office purchase?", a: "It depends on the property and its stage. Ask a chartered accountant or a lawyer about GST, stamp duty and registration costs for your case before you pay." },
    { q: "Can I sell my office in {A} through Assetzpro?", a: "Yes. Share the building, size and expected price. Interested buyers are matched, subject to demand, and brokerage is agreed in writing before work starts." },
  ],
  "shop-for-rent": [
    { q: "What matters most when taking a shop on rent in {A}?", a: "Frontage and visibility, footfall at your trading hours, parking, the permitted use and signage rights. Also check the lock-in, the yearly increase and who pays maintenance." },
    { q: "Do I need a licence to run a business from a shop in {A}?", a: "Many businesses need local licences or registrations, depending on the activity. Check with the relevant authority or a professional before you pay a deposit." },
    { q: "Do I pay to enquire about a shop for rent in {A}?", a: "No. Enquiring is free, and any brokerage is agreed in writing before work starts." },
  ],
  "commercial-space-for-lease": [
    { q: "What is commercial space for lease in {A} used for?", a: "Offices, shops, showrooms, clinics and small studios, depending on the approved use of the unit. Confirm that the approved use matches your business before you pay a deposit." },
    { q: "What lease terms should I agree for commercial space in {A}?", a: "Agree the lock-in, notice period, yearly increase, deposit, maintenance, fit-out rules and what happens to fit-out at the end. Check whether the lease must be registered and whether GST applies to the rent." },
    { q: "Do I pay to enquire about commercial space for lease in {A}?", a: "No. Enquiring is free, and any brokerage is agreed in writing before work starts." },
  ],
  "commercial-space-for-sale": [
    { q: "What should I check before buying commercial space in {A}?", a: "The title papers, approved use, carpet and built-up area, occupation certificate, building dues and whether a tenant is already in the unit." },
    { q: "Can I buy commercial space that is already let in {A}?", a: "Yes, but ask for the agreement, the rent, the lock-in and the end date, and confirm the tenant will continue. The income depends on the tenant staying." },
    { q: "Can I sell my commercial space in {A} through Assetzpro?", a: "Yes. Share the building, size and expected price. Interested buyers are matched, subject to demand, and brokerage is agreed in writing before work starts." },
  ],
  "shop-for-sale": [
    { q: "What should I check before buying a shop in {A}?", a: "The title papers, approved use, current tenant and rent, property tax record, occupation certificate and any dues, plus frontage and signage rights." },
    { q: "Can I buy a shop that is already let?", a: "Yes, but ask for the agreement, the rent, the lock-in and the end date, and confirm the tenant will continue. The income depends on the tenant staying." },
    { q: "Can I sell my shop in {A} through Assetzpro?", a: "Yes. Share the location, size and expected price. Interested buyers are matched, subject to demand, and brokerage is agreed in writing before work starts." },
  ],
};


/** Area-specific points for the checklist, drawn from what each area page already says. Keyed by area, then property type. */
const WATCH: Partial<Record<PuneAreaSlug, Record<Base, string[]>>> = {
  "viman-nagar": {
    flat: [
      "Visit the street in the morning and in the evening, because road and aircraft noise differ from one street and floor to the next.",
      "If you travel often, test the real route to the airport and to your workplace at your usual hour before you agree the rent.",
    ],
    office: [
      "Nagar Road traffic changes how long staff and visitors take to arrive, so test the route at peak hour and confirm parking and access hours.",
      "Compare the unit with space in Kalyani Nagar and Kharadi, which are close by, before you decide.",
    ],
    shop: [
      "A large retail destination in the wider area changes where customers go, so look at which shops already trade on the same road.",
      "Confirm the approved use, signage rules and parking before you pay a deposit.",
    ],
  },
  "kalyani-nagar": {
    flat: [
      "Many buildings here are well established, so ask the building's age and compare maintenance between older and newer ones.",
      "Test the route to Koregaon Park, Viman Nagar or Yerawada at your usual hour, because the Nagar Road side can be slow at peak times.",
    ],
    office: [
      "Confirm that the unit is approved for office use and that clients can reach it easily, as access differs from street to street.",
      "Compare buildings on parking and access hours, not only on rent per square foot.",
    ],
    shop: [
      "Showrooms and retail units depend on the road they face, so compare frontage and visibility on that road.",
      "Ask who the current tenant is and what rent is paid if the unit is already let.",
    ],
  },
  mundhwa: {
    flat: [
      "Newer projects and older buildings both exist, so check the MahaRERA registration and possession date for a project and the approach road for any building.",
      "Test the route to Magarpatta, Kharadi or Koregaon Park at your usual hour before you commit.",
    ],
    office: [
      "Offices here are mostly small and local, so confirm the approved use and the access for staff and customers.",
      "Compare with space in Magarpatta City and Kharadi if you need a business park address.",
    ],
    shop: [
      "Main-road shops and lane shops get very different footfall, so visit at your trading hours.",
      "Check the frontage, parking and any rules on signage before you pay a deposit.",
    ],
  },
  "koregaon-park": {
    flat: [
      "Many buildings are older, so ask for the sale deed, society records and latest tax receipts before you pay a booking amount.",
      "Check parking and access on the exact lane, which can be tight at busy hours.",
    ],
    office: [
      "Boutique offices and studios are common, so confirm the permitted use and any extra approval your business needs.",
      "Ask about parking for staff and visitors on that lane before you sign.",
    ],
    shop: [
      "Cafes, clinics and restaurants often need extra approvals, so confirm the permitted use of the unit in writing.",
      "Visit at your trading hours to see the footfall on that lane.",
    ],
  },
  "koregaon-park-annexe": {
    flat: [
      "Compare the same size of flat here with Koregaon Park and Mundhwa on rent, parking and maintenance before you decide.",
      "Test the approach road to the exact building at your usual travel hour.",
    ],
    office: [
      "Small offices and studios depend on access for staff and visitors, so confirm the parking and the approved use.",
      "Compare the unit with space in Koregaon Park and Kalyani Nagar, which are close by.",
    ],
    shop: [
      "Footfall depends on the road the shop faces, so visit at your trading hours before you agree the rent.",
      "Ask for the permitted use and any signage rules in writing.",
    ],
  },
  amanora: {
    flat: [
      "Towers differ more from each other than Amanora differs from the next area, so name your budget and floor first and view three or four matching towers, not the whole township.",
      "Ask which tower you are being shown and compare its floor, facing, building age and parking with another tower on the same visit.",
    ],
    office: [
      "Amanora is mainly residential, so confirm the unit is approved for office use and compare it with space in Magarpatta City and Hadapsar before you decide.",
      "Ask whether the unit is inside the township, on a main road or in a nearby commercial building, because access for staff and clients differs.",
    ],
    shop: [
      "Visit at your trading hours to see whether a lane inside the campus, a main road or a quiet lane suits your business.",
      "Look at which businesses already trade in the same lane, so that your shop does not compete with a neighbour selling the same thing.",
    ],
  },
  magarpatta: {
    flat: [
      "Each society inside Magarpatta City has its own age, size and tenant rules, so compare societies before you compare rents.",
      "If you work in Cybercity, test the route from the society to your office at your usual hour instead of trusting the map distance.",
    ],
    office: [
      "Offices are normally taken in commercial buildings such as Cybercity and Destination Centre. A flat in a society usually cannot be used as an office, so confirm the approved use in writing.",
      "Ask about access hours, parking and internet options in the building before you sign.",
    ],
    shop: [
      "Ask the society or building about rules on signage, trading hours and the kind of business allowed before you pay a deposit.",
      "Footfall follows the daily routine of residents and office staff, so visit at lunchtime and in the evening.",
    ],
  },
  kharadi: {
    flat: [
      "Rental demand follows the office workforce, so test the route from the flat to EON IT Park or World Trade Center Pune at peak hour.",
      "For a new project, compare the MahaRERA registration and the promised possession date with the brochure.",
    ],
    office: [
      "Compare business parks such as EON IT Park and World Trade Center Pune with smaller commercial buildings on access hours, power backup and parking.",
      "Agree who pays for fit-out and what happens to it when the lease ends.",
    ],
    shop: [
      "Lunchtime and evening footfall matters most near office clusters and residential projects, so visit at both times.",
      "Check whether GST applies to the rent and who pays maintenance.",
    ],
  },
  hadapsar: {
    flat: [
      "Hadapsar mixes older societies, newer projects and township flats, so check the exact building and street, not the area name.",
      "Traffic on Solapur Road changes the real commute to Magarpatta, Kharadi or the industrial estate, so test it at your usual hour.",
    ],
    office: [
      "Compare buildings along Solapur Road with those near Hadapsar Industrial Estate on access for staff and customers.",
      "Confirm the approved use of the unit and who pays maintenance before you sign.",
    ],
    shop: [
      "Frontage and visibility from the road decide a Hadapsar shop, so compare similar shops on the same stretch.",
      "If the shop is already let, ask who the tenant is and what rent is paid.",
    ],
  },
};

/** Intent copy for areas without hand-written text, built from the area page's own content. */
function deriveCopy(slug: PuneAreaSlug): AreaIntentCopy {
  const a = PUNE_AREAS[slug];
  const n = a.name;
  const nearNames = a.near.map((x) => PUNE_AREAS[x].name);
  const sale = (t: string) => `${t} Ask for the sale deed, society NOC, latest tax receipt and any loan details before you pay a booking amount.`;
  return {
    short: n,
    full: n,
    hubs: [`Commercial buildings and main roads in ${n}`, ...nearNames.slice(0, 2).map((x) => `${x}, a short distance away`)],
    local: {
      flat: {
        rent: `${a.about[1] ?? a.about[0]} ${a.residential.body}`,
        sale: sale(`${a.about[0]} Buyers compare projects on possession date and RERA status, and resale flats against similar flats in the same building.`),
      },
      office: {
        rent: a.commercial.body,
        sale: `Buying an office in ${n} suits a business that wants a fixed base in this part of Pune. Check the title papers, the approved use, the carpet and built-up area, the occupation certificate and dues to the building, and ask whether a tenant is already in the unit. ${a.commercial.body}`,
      },
      shop: {
        rent: a.commercial.body,
        sale: `A shop purchase in ${n} depends on the street, frontage and footfall. Check the approved use, signage rights, parking, the current tenant and rent, the property tax record and the title papers before you pay a booking amount.`,
      },
    },
    specific: {
      flat: {
        q: `What should I compare when choosing a flat in ${n}?`,
        rent: `Compare buildings on age, parking, maintenance and tenant rules, not only on rent, and test the real travel time to your workplace at your usual hour. Share your needs and matching flats are shortlisted.`,
        sale: `Compare projects on possession date and RERA status and resale flats on documents and price against similar flats in the same building. Share your needs and matching flats are shortlisted.`,
      },
      office: {
        q: `Can a flat in ${n} be used as an office?`,
        rent: `Usually not. Residential buildings often do not allow business use, so confirm the permitted use in writing. Offices are normally taken in units approved for commercial use.`,
        sale: `Usually not. A purchase for office use should be a unit approved as commercial. Confirm the approved use before you pay a booking amount.`,
      },
      shop: {
        q: `Who decides what business a shop in ${n} can run?`,
        rent: `The approved use of the unit and the rules of the building both matter. Ask for the permitted use and any signage or timing rules in writing before you pay a deposit.`,
        sale: `The approved use of the unit and the rules of the building both matter. Ask for them in writing, because they affect who can rent the shop later and what it can earn.`,
      },
    },
  };
}

/** Hand-written local text for the areas that are not in AREA_COPY, so each page carries its own wording. */
const NEW_LOCAL: Partial<Record<PuneAreaSlug, { hubs: string[]; local: Record<Base, Record<Mode, string>> }>> = {
  "viman-nagar": {
    hubs: ["Phoenix Marketcity and retail in the wider area", "Offices and apartment buildings near Pune airport", "Kalyani Nagar and Kharadi, close by"],
    local: {
      flat: { rent: "Viman Nagar sits next to Pune airport, so tenants who fly often or work on the airport and Nagar Road side look here first. Streets differ in noise and traffic, so view the exact flat in the morning and in the evening, and compare floor, building age, parking and monthly maintenance.", sale: "Buyers in Viman Nagar compare newer projects with older resale buildings. For a resale flat ask for the sale deed, society NOC, latest tax receipt and any loan details. For a project, check the MahaRERA registration and the possession date, and compare the price with similar flats on the same road." },
      office: { rent: "Offices in Viman Nagar suit businesses that want an address near the airport with road access to Kalyani Nagar and Kharadi. Compare carpet and built-up areas, parking, access hours, the lock-in and the yearly increase, and confirm the unit is approved for office use.", sale: "Buying an office in Viman Nagar suits a business that wants its own base on the airport side. Check the title papers, the occupation certificate, the approved use and any dues to the building, and ask whether a tenant already occupies the unit and on what terms." },
      shop: { rent: "Shops here sit among apartment buildings, offices and a large retail destination in the wider area, so customer flow varies by road. Compare frontage, parking and the permitted use, and visit at the hours you plan to trade.", sale: "A shop purchase in Viman Nagar depends on the road and on how much of the footfall passes your frontage. Check the approved use, signage rights, the current tenant and rent, the tax record and the title papers before you pay a booking amount." },
    },
  },
  "kalyani-nagar": {
    hubs: ["Restaurants, offices and retail within the area", "Koregaon Park and Viman Nagar, a short distance away", "Yerawada and the Nagar Road side"],
    local: {
      flat: { rent: "Kalyani Nagar lies between Koregaon Park, Viman Nagar and Yerawada, with many well-established buildings. Tenants who want a central east Pune address look here. Ask the building's age, compare maintenance and parking between older and newer buildings, and test the route to your workplace on the Nagar Road side.", sale: "Many resale flats in Kalyani Nagar are in established buildings, so the society's records matter. Ask for the sale deed, society NOC, latest tax receipt and maintenance dues certificate, and compare the price with similar flats in the same building before you pay a booking amount." },
      office: { rent: "Offices in Kalyani Nagar suit professional firms and small businesses that want a central east Pune base. Compare buildings on parking, access hours and the approved use, and agree the lock-in, the deposit and the yearly increase in writing.", sale: "Buying an office in Kalyani Nagar suits a firm that wants a long-term base here. Check the title papers, the occupation certificate and the approved use, and ask for any dues to the building and the terms of any existing tenant." },
      shop: { rent: "Showrooms and shops in Kalyani Nagar depend on the road they face, since the area mixes apartments, offices, restaurants and retail. Compare frontage, visibility and parking, and look at which businesses already trade nearby.", sale: "A shop purchase in Kalyani Nagar is a long-term decision, so ask who the tenant is, what rent is paid and when the agreement ends. Check the approved use, signage rights, the tax record and the title papers." },
    },
  },
  "mundhwa": {
    hubs: ["Shops along the main roads", "Magarpatta City and Kharadi, a short distance away", "Koregaon Park and Kalyani Nagar on the other side"],
    local: {
      flat: { rent: "Mundhwa lies between Koregaon Park and Kalyani Nagar on one side and Magarpatta, Hadapsar and Kharadi on the other, so tenants who work in those areas often choose it. Newer projects and older buildings both exist, so compare age, parking, maintenance and the approach road, and test the route to work at your usual hour.", sale: "Buyers in Mundhwa compare newer projects on possession date and RERA status, and resale flats on documents and price against similar flats in the same building. Ask for the sale deed, society NOC, latest tax receipt and any loan details." },
      office: { rent: "Offices in Mundhwa are mostly small and serve local businesses and professionals. Confirm the approved use, the parking and the access for staff and visitors, and compare with Magarpatta City and Kharadi if you need a business park address.", sale: "Buying an office in Mundhwa suits a small business that wants its own space close to east Pune's main areas. Check the title papers, the approved use, the carpet and built-up areas and any dues to the building, and ask whether a tenant occupies it." },
      shop: { rent: "Shops along Mundhwa's main roads and shops on quieter lanes get very different footfall. Compare frontage, parking and the approved use, and visit at the hours you plan to trade before you agree the rent.", sale: "A shop purchase in Mundhwa depends on the road and the frontage. Ask who the current tenant is and what rent is paid, and check the approved use, signage rights, the tax record and the title papers before you pay a booking amount." },
    },
  },
  "koregaon-park": {
    hubs: ["Cafes, restaurants and offices within the locality", "Kalyani Nagar and Mundhwa, close by", "Koregaon Park Annexe, the neighbouring locality"],
    local: {
      flat: { rent: "Koregaon Park mixes apartments, bungalows, cafes and offices on tree-lined lanes close to the city centre. Many buildings are older, so the condition of the building, the lift, parking and the monthly maintenance matter more than the locality name, and the exact lane matters as much as the flat.", sale: "Many flats in Koregaon Park are in older buildings, so ask for the sale deed, the society's records, the latest tax receipts and any loan details before you pay a booking amount, and compare the price with similar flats on the same lane." },
      office: { rent: "Boutique offices, studios and consulting rooms are common in Koregaon Park. Confirm the permitted use and any extra approval your business needs, ask about parking for staff and visitors on that lane, and agree the lock-in, the deposit and the yearly increase in writing.", sale: "Buying an office in Koregaon Park suits a professional firm or studio that wants a central address. Check the title papers, the approved use, the occupation certificate and dues to the building, and ask about any existing tenant." },
      shop: { rent: "Cafes, restaurants and retail units are common in Koregaon Park, and many need extra approvals beyond the lease. Confirm the permitted use in writing, compare frontage and footfall on the lane, and visit at your trading hours.", sale: "A shop purchase in Koregaon Park depends on the lane and the approved use, especially for a cafe or restaurant. Ask who the tenant is, what rent is paid and when the agreement ends, and check the title papers and the tax record." },
    },
  },
  "koregaon-park-annexe": {
    hubs: ["Koregaon Park, the neighbouring locality", "Mundhwa, on the other side", "Small offices and shops along nearby roads"],
    local: {
      flat: { rent: "Koregaon Park Annexe is next to Koregaon Park on the side towards Mundhwa, and tenants who like the Koregaon Park address but want to compare another lane or building look here too. Compare the same size of flat on rent, parking and maintenance with Koregaon Park and Mundhwa, and test the approach road at your usual hour.", sale: "Buyers in Koregaon Park Annexe compare projects and resale flats against the neighbouring localities. Ask for the sale deed, society NOC, latest tax receipt and loan details for a resale flat, or the MahaRERA registration and possession date for a project." },
      office: { rent: "Small offices and studios in Koregaon Park Annexe suit people who live and work nearby. Confirm the approved use, the parking and the access for staff and visitors, and compare the unit with space in Koregaon Park and Kalyani Nagar.", sale: "Buying an office in Koregaon Park Annexe suits a small business or professional that wants its own space on this side of the city. Check the title papers, the approved use, the occupation certificate and dues to the building." },
      shop: { rent: "Shop footfall in Koregaon Park Annexe depends on the road the unit faces, so visit at your trading hours and compare frontage, parking and the permitted use before you agree the rent.", sale: "A shop purchase in Koregaon Park Annexe depends on the road and the current tenant. Ask what rent is paid and when the agreement ends, and check the approved use, signage rights and title papers." },
    },
  },
};

export function getAreaCopy(slug: PuneAreaSlug): AreaIntentCopy {
  if (AREA_COPY[slug]) return AREA_COPY[slug]!;
  const d = deriveCopy(slug);
  const n = NEW_LOCAL[slug];
  return n ? { ...d, hubs: n.hubs, local: n.local } : d;
}

const BHK_TEXT: Record<"1" | "2" | "3", { who: string; size: string }> = {
  "1": { who: "a single professional, a couple or a small household", size: "Carpet areas vary by building, so compare the actual area, not only the BHK label." },
  "2": { who: "a small family, a couple who work from home or two sharers", size: "Carpet areas vary by building, so compare the actual area, not only the BHK label." },
  "3": { who: "a larger family or a household that wants a spare room", size: "Carpet areas vary a lot between buildings, so compare the actual area and the layout, not only the BHK label." },
};

export function buildIntentPage(area: PuneAreaSlug, slug: IntentSlug) {
  const copy = getAreaCopy(area);
  const a = copy.short;
  const A = PUNE_AREAS[area];

  if (isBhk(slug)) {
    const n = slug[0] as "1" | "2" | "3";
    const t = BHK_TEXT[n];
    const title = `${n} BHK Flat in ${a}, Pune: Rent and Sale`;
    const h1 = `${n} BHK flat in ${a}, Pune: for rent and for sale`;
    const description = `${n} BHK flat for rent or sale in ${copy.full}, Pune. Share budget and date, get matching options. MahaRERA registered. By appointment.`;
    const lead = `Looking for a ${n} BHK flat in ${copy.full}, to rent or to buy? Share your budget and date and matching ${n} BHK flats are shortlisted for a visit. Owners who want to let or sell a ${n} BHK can share the details too.`;
    const short = `Assetzpro Services helps with ${n} BHK flats for rent and sale in ${copy.full}, Pune. Enquiring is free, availability changes, and nothing is listed that is not actually available. Pavan Vatyani is MahaRERA registered (A52100037796). Meetings are by appointment.`;
    const local =
      `A ${n} BHK flat in ${a} usually suits ${t.who}. ${t.size} ${A.residential.body}`;
    const faqs: Faq[] = [
      { q: `How do I find a ${n} BHK flat for rent in ${a}?`, a: `Share your budget, the move-in date, furnishing preference and who will live there. Matching ${n} BHK flats in ${a} and nearby are shortlisted, subject to availability.` },
      { q: `What should I check before buying a ${n} BHK flat in ${a}?`, a: `For a project, check the MahaRERA registration and the possession date. For a resale flat, ask for the sale deed, society NOC, latest tax receipt, maintenance dues certificate and loan details, and compare the price with similar flats in the same building.` },
      { q: `Do rent and prices change for a ${n} BHK in ${a}?`, a: `Yes, they change with the building, floor, furnishing and demand, so ask for current figures for the exact flat. No rent or price is quoted on this page because none is held to display.` },
      { q: `Can I list my ${n} BHK in ${a} for rent or sale?`, a: `Yes. Share the building, floor, size and expected rent or price. Interested tenants or buyers are matched, subject to demand, and brokerage is agreed in writing before work starts.` },
    ];
    return {
      slug, kind: "flat" as Kind, mode: "rent or sale", typeWord: `${n} BHK flat`, areaShort: a, areaFull: copy.full,
      title, h1, description, lead, short, heading: `${n} BHK flat in ${copy.full}`,
      local, hubs: copy.hubs,
      checks: {
        heading: `What to check before renting or buying a ${n} BHK flat in ${a}`,
        items: [
          "Compare the carpet area and layout of the exact flat, not only the BHK label.",
          "For a rental, ask what maintenance covers, who pays it and whether the society has tenant rules.",
          "For a purchase, ask for the sale deed, society NOC and latest tax receipt, or check the MahaRERA registration for a project.",
          "Confirm parking, power backup and lift access for the specific building and floor.",
          "Put every agreed amount and term in writing and pay by bank transfer against a receipt.",
        ],
      },
      steps: STEPS.rent,
      faqs,
    };
  }

  const parsed = parseIntent(slug);
  if (!parsed) return null;
  const { kind, mode } = parsed;
  const word = KIND_LABEL[kind];
  const isLease = slug === "commercial-space-for-lease";
  const rentSale = mode === "rent" ? (kind === "commercial" ? "lease" : "rent") : "sale";
  const t = slug as TypeSlug;

  const fit = (t: string) => (t.length > 60 ? t.split(": ")[0] : t);
  const rawTitle =
    slug === "flat-for-rent" ? `Flats for Rent in ${a}, Pune: 1, 2 and 3 BHK`
    : slug === "flat-for-sale" ? `Flats for Sale in ${a}, Pune: Check Before You Buy`
    : slug === "office-for-rent" ? `Office Space for Rent in ${a}, Pune`
    : slug === "office-for-sale" ? `Office for Sale in ${a}, Pune: Buy Commercial Space`
    : slug === "shop-for-rent" ? `Shop for Rent in ${a}, Pune: Retail and Showroom`
    : slug === "shop-for-sale" ? `Shop for Sale in ${a}, Pune: Buy Retail Space`
    : isLease ? `Commercial Space for Lease in ${a}, Pune: Office, Shop`
    : `Commercial Space for Sale in ${a}, Pune: Office, Shop`;
  const title = fit(rawTitle);

  const h1 = `${word.heading} for ${rentSale} in ${a}, Pune`;
  const description = `${word.heading} for ${rentSale} in ${copy.full}, Pune. Share size, budget and ${mode === "rent" ? "date" : "timeline"}, get matching options. MahaRERA registered. By appointment.`;
  const lead =
    mode === "rent"
      ? `Looking for ${kind === "commercial" ? "commercial space" : `a ${word.noun}`} for ${rentSale} in ${copy.full}? Share the size, budget and ${kind === "flat" ? "move-in" : "start"} date and ${word.plural} that match are shortlisted for a visit. Owners who want to let ${kind === "commercial" ? "commercial space" : `a ${word.noun}`} can share the details too.`
      : `Looking for ${kind === "commercial" ? "commercial space" : `a ${word.noun}`} for sale in ${copy.full}? Share the size, budget and timeline and ${word.plural} that match are shortlisted. Owners who want to sell can share the details too.`;
  const short =
    `Assetzpro Services helps with ${kind === "commercial" ? "commercial space" : `a ${word.noun}`} for ${rentSale} in ${copy.full}, Pune. ` +
    `Enquiring is free, availability changes, and nothing is listed that is not actually available. ` +
    `Pavan Vatyani is MahaRERA registered (A52100037796). Meetings are by appointment.`;

  const base: Base = kind === "commercial" ? "office" : (kind as Base);
  const spec = copy.specific[base];
  const specQ = kind === "commercial" ? `Which businesses take commercial space in ${a}?` : spec.q;
  const specA = kind === "commercial"
    ? `Offices, shops, showrooms, clinics and small studios, depending on the approved use of the unit and the building's rules. Share the business type and size and matching units are shortlisted.`
    : mode === "rent" ? spec.rent : spec.sale;
  const faqs: Faq[] = [
    { q: specQ, a: specA },
    // One property-type question; the repeated "do I pay" and "can I sell" answers live on the area page and the contact page.
    ...GENERIC[t].slice(0, 1).map((g) => ({ q: g.q.replaceAll("{A}", a), a: g.a })),
  ];

  const local =
    kind === "commercial"
      ? `${mode === "rent" ? `Commercial space for lease in ${copy.full} covers offices, shops and showrooms.` : `Buying commercial space in ${copy.full} covers offices, shops and showrooms.`} ${copy.local.office[mode]} ${copy.local.shop[mode]}`
      : copy.local[kind as Base][mode];

  return {
    slug, kind, mode, typeWord: word.noun, areaShort: a, areaFull: copy.full,
    title, h1, description, lead, short, heading: `${word.heading} for ${rentSale} in ${copy.full}`,
    local,
    hubs: copy.hubs,
    checks: {
      heading: CHECKS[t].heading(a),
      // Three points common to the property type, then the points that only apply to this area.
      items: [
        ...CHECKS[t].items.slice(0, 3),
        ...(kind === "commercial" ? [...(WATCH[area]?.office ?? []).slice(0, 1), ...(WATCH[area]?.shop ?? []).slice(0, 1)] : WATCH[area]?.[kind as Base] ?? []),
      ],
    },
    how: `Share the size, budget and ${mode === "rent" ? "start date" : "timeline"} for ${kind === "commercial" ? "commercial space" : `${/^[aeiou]/i.test(word.noun) ? "an" : "a"} ${word.noun}`} in ${copy.full}. Matching options are shortlisted, subject to availability, and visits are by appointment at ${copy.full} or at the property.`,
    faqs,
  };
}
