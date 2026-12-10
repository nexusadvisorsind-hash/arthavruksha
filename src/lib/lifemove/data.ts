// Indicative asking-price and rent ranges for the area finder. Dated, not an offer.
// Commute minutes are the midpoint of Google Maps typical-traffic ranges, Thursday 9:30, checked 9 December 2026. Rows marked "To verify" need local confirmation.
export type City = "Pune" | "Ahmedabad";
export type Lifestyle = "Quiet" | "Social" | "Family" | "Convenience" | "Budget" | "Luxury" | "Balanced";
export type Level = "Low" | "Medium" | "High";

export interface AreaRow {
  city: City; area: string; zone: string; lifestyle: Lifestyle; traffic: Level;
  psfLow: number; psfHigh: number; rentLow: number; rentHigh: number;
  rentConfidence: Level; commute: number[]; source: string;
  /** 0 to -1 as in the old sheet. Not filled yet: no sourced civic data, so it scores 0. */
  civicPenalty?: number;
}

/** Typical 2BHK carpet-plus size used for buy-vs-rent maths. */
export const HOME_SQFT: Record<City, number> = { Pune: 950, Ahmedabad: 1100 };
export const DATA_AS_OF = "9 December 2026";
export const HUBS: Record<City, string[]> = {"Pune": ["Hinjewadi", "Kharadi", "Magarpatta", "Central Pune", "PCMC"], "Ahmedabad": ["GIFT City", "Prahlad Nagar", "Gandhinagar", "Thaltej", "CG Road"]};
export const AREAS: AreaRow[] = [
 {
  "city": "Pune",
  "area": "Hinjewadi",
  "zone": "West",
  "lifestyle": "Convenience",
  "traffic": "High",
  "psfLow": 7900,
  "psfHigh": 13200,
  "rentLow": 20000,
  "rentHigh": 32000,
  "rentConfidence": "Medium",
  "commute": [
   8,
   90,
   90,
   58,
   34
  ],
  "source": "Housing.com, Square Yards, NoBroker, Sobha; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Wakad",
  "zone": "West",
  "lifestyle": "Convenience",
  "traffic": "High",
  "psfLow": 8400,
  "psfHigh": 12600,
  "rentLow": 21000,
  "rentHigh": 34000,
  "rentConfidence": "High",
  "commute": [
   26,
   82,
   82,
   50,
   26
  ],
  "source": "Square Yards, TradeBrains, Housing.com listings; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Tathawade",
  "zone": "West",
  "lifestyle": "Quiet",
  "traffic": "Low",
  "psfLow": 7200,
  "psfHigh": 10000,
  "rentLow": 19000,
  "rentHigh": 28000,
  "rentConfidence": "Low",
  "commute": [
   28,
   90,
   90,
   55,
   31
  ],
  "source": "Square Yards, Pune Reality Hub; rent inferred; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Punawale",
  "zone": "West",
  "lifestyle": "Quiet",
  "traffic": "Low",
  "psfLow": 6300,
  "psfHigh": 8900,
  "rentLow": 16000,
  "rentHigh": 24000,
  "rentConfidence": "Medium",
  "commute": [
   34,
   92,
   90,
   58,
   34
  ],
  "source": "Square Yards, Pune Reality Hub; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Ravet",
  "zone": "West",
  "lifestyle": "Budget",
  "traffic": "Low",
  "psfLow": 5800,
  "psfHigh": 8400,
  "rentLow": 16000,
  "rentHigh": 23000,
  "rentConfidence": "Medium",
  "commute": [
   34,
   85,
   85,
   62,
   24
  ],
  "source": "Square Yards, Pune Reality Hub; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Pimple Saudagar",
  "zone": "West",
  "lifestyle": "Convenience",
  "traffic": "Medium",
  "psfLow": 8900,
  "psfHigh": 12600,
  "rentLow": 22000,
  "rentHigh": 32000,
  "rentConfidence": "Medium",
  "commute": [
   34,
   70,
   68,
   45,
   18
  ],
  "source": "Square Yards, NoBroker, Housing.com; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Pimple Nilakh",
  "zone": "West",
  "lifestyle": "Balanced",
  "traffic": "Medium",
  "psfLow": 8900,
  "psfHigh": 13200,
  "rentLow": 22000,
  "rentHigh": 32000,
  "rentConfidence": "Low",
  "commute": [
   30,
   75,
   70,
   42,
   30
  ],
  "source": "Square Yards, Kolte Patil; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Baner",
  "zone": "West",
  "lifestyle": "Social",
  "traffic": "High",
  "psfLow": 10500,
  "psfHigh": 15800,
  "rentLow": 28000,
  "rentHigh": 42000,
  "rentConfidence": "High",
  "commute": [
   31,
   75,
   68,
   38,
   34
  ],
  "source": "Sobha, Square Yards, Housing.com listings; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Balewadi",
  "zone": "West",
  "lifestyle": "Social",
  "traffic": "Medium",
  "psfLow": 10000,
  "psfHigh": 15300,
  "rentLow": 28000,
  "rentHigh": 42000,
  "rentConfidence": "Medium",
  "commute": [
   31,
   82,
   75,
   42,
   42
  ],
  "source": "Square Yards, TradeBrains; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Aundh",
  "zone": "West",
  "lifestyle": "Social",
  "traffic": "High",
  "psfLow": 11100,
  "psfHigh": 16300,
  "rentLow": 26000,
  "rentHigh": 38000,
  "rentConfidence": "Medium",
  "commute": [
   39,
   65,
   58,
   30,
   34
  ],
  "source": "Square Yards, Homebazaar, Pune Reality Hub; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Kothrud",
  "zone": "Central",
  "lifestyle": "Family",
  "traffic": "High",
  "psfLow": 12100,
  "psfHigh": 17400,
  "rentLow": 26000,
  "rentHigh": 38000,
  "rentConfidence": "Low",
  "commute": [
   48,
   75,
   60,
   18,
   60
  ],
  "source": "NoBroker, Sobha, Square Yards; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Bavdhan",
  "zone": "West",
  "lifestyle": "Quiet",
  "traffic": "Low",
  "psfLow": 8400,
  "psfHigh": 14200,
  "rentLow": 22000,
  "rentHigh": 32000,
  "rentConfidence": "Low",
  "commute": [
   33,
   78,
   75,
   34,
   48
  ],
  "source": "Aurum; rent inferred; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Pashan-Sus",
  "zone": "West",
  "lifestyle": "Quiet",
  "traffic": "Low",
  "psfLow": 7900,
  "psfHigh": 11600,
  "rentLow": 21000,
  "rentHigh": 30000,
  "rentConfidence": "Low",
  "commute": [
   31,
   75,
   68,
   39,
   42
  ],
  "source": "Square Yards; rent inferred; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Kharadi",
  "zone": "East",
  "lifestyle": "Social",
  "traffic": "High",
  "psfLow": 9500,
  "psfHigh": 14700,
  "rentLow": 28000,
  "rentHigh": 42000,
  "rentConfidence": "High",
  "commute": [
   92,
   4,
   23,
   58,
   70
  ],
  "source": "Housing.com, Square Yards listings; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Viman Nagar",
  "zone": "East",
  "lifestyle": "Social",
  "traffic": "High",
  "psfLow": 10500,
  "psfHigh": 15800,
  "rentLow": 28000,
  "rentHigh": 46000,
  "rentConfidence": "Medium",
  "commute": [
   78,
   20,
   36,
   42,
   58
  ],
  "source": "NoBroker, Square Yards, Pune Reality Hub; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Kalyani Nagar",
  "zone": "East",
  "lifestyle": "Luxury",
  "traffic": "High",
  "psfLow": 13700,
  "psfHigh": 20500,
  "rentLow": 34000,
  "rentHigh": 50000,
  "rentConfidence": "Medium",
  "commute": [
   75,
   30,
   22,
   36,
   50
  ],
  "source": "Square Yards, Pune Reality Hub; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Koregaon Park",
  "zone": "East",
  "lifestyle": "Luxury",
  "traffic": "High",
  "psfLow": 15300,
  "psfHigh": 23200,
  "rentLow": 38000,
  "rentHigh": 58000,
  "rentConfidence": "Medium",
  "commute": [
   68,
   37,
   24,
   30,
   45
  ],
  "source": "Square Yards, Homebazaar, Pune Reality Hub; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Yerwada",
  "zone": "East",
  "lifestyle": "Balanced",
  "traffic": "High",
  "psfLow": 8400,
  "psfHigh": 13200,
  "rentLow": 24000,
  "rentHigh": 35000,
  "rentConfidence": "Low",
  "commute": [
   60,
   34,
   36,
   26,
   38
  ],
  "source": "Square Yards; rent inferred; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Dhanori",
  "zone": "East",
  "lifestyle": "Budget",
  "traffic": "Medium",
  "psfLow": 5500,
  "psfHigh": 7900,
  "rentLow": 17000,
  "rentHigh": 25000,
  "rentConfidence": "Medium",
  "commute": [
   72,
   36,
   52,
   45,
   50
  ],
  "source": "Quikr (Q3 2025), Pune Reality Hub; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Wagholi",
  "zone": "East",
  "lifestyle": "Budget",
  "traffic": "Medium",
  "psfLow": 4700,
  "psfHigh": 7200,
  "rentLow": 15000,
  "rentHigh": 23000,
  "rentConfidence": "Medium",
  "commute": [
   102,
   26,
   42,
   72,
   82
  ],
  "source": "Kolte Patil, Pune Reality Hub, Square Yards; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Hadapsar",
  "zone": "East",
  "lifestyle": "Balanced",
  "traffic": "High",
  "psfLow": 6500,
  "psfHigh": 10000,
  "rentLow": 19000,
  "rentHigh": 31000,
  "rentConfidence": "Medium",
  "commute": [
   92,
   26,
   5,
   50,
   72
  ],
  "source": "Housing.com and Square Yards differ widely; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Magarpatta City",
  "zone": "East",
  "lifestyle": "Convenience",
  "traffic": "Medium",
  "psfLow": 11100,
  "psfHigh": 15300,
  "rentLow": 32000,
  "rentHigh": 44000,
  "rentConfidence": "Medium",
  "commute": [
   92,
   26,
   3,
   55,
   72
  ],
  "source": "Square Yards, Magarpatta listings; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Mundhwa",
  "zone": "East",
  "lifestyle": "Balanced",
  "traffic": "Medium",
  "psfLow": 7900,
  "psfHigh": 12100,
  "rentLow": 22000,
  "rentHigh": 34000,
  "rentConfidence": "Medium",
  "commute": [
   92,
   13,
   11,
   55,
   70
  ],
  "source": "Square Yards; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Chinchwad",
  "zone": "PCMC",
  "lifestyle": "Balanced",
  "traffic": "Medium",
  "psfLow": 6300,
  "psfHigh": 9300,
  "rentLow": 18000,
  "rentHigh": 27000,
  "rentConfidence": "Medium",
  "commute": [
   39,
   65,
   65,
   44,
   6
  ],
  "source": "Pune Reality Hub, Square Yards; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Pimpri",
  "zone": "PCMC",
  "lifestyle": "Budget",
  "traffic": "Medium",
  "psfLow": 5800,
  "psfHigh": 8600,
  "rentLow": 17000,
  "rentHigh": 25000,
  "rentConfidence": "Medium",
  "commute": [
   39,
   65,
   65,
   44,
   6
  ],
  "source": "Square Yards, Pune Reality Hub; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Moshi",
  "zone": "PCMC",
  "lifestyle": "Quiet",
  "traffic": "Low",
  "psfLow": 4400,
  "psfHigh": 6500,
  "rentLow": 12000,
  "rentHigh": 18000,
  "rentConfidence": "Medium",
  "commute": [
   60,
   78,
   82,
   60,
   30
  ],
  "source": "Pune Reality Hub (rent); price inferred; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Kondhwa",
  "zone": "South",
  "lifestyle": "Family",
  "traffic": "Medium",
  "psfLow": 6100,
  "psfHigh": 9300,
  "rentLow": 18000,
  "rentHigh": 28000,
  "rentConfidence": "Medium",
  "commute": [
   85,
   60,
   37,
   40,
   68
  ],
  "source": "Housing.com, Square Yards listings; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "NIBM Road",
  "zone": "South",
  "lifestyle": "Family",
  "traffic": "Medium",
  "psfLow": 7200,
  "psfHigh": 11100,
  "rentLow": 20000,
  "rentHigh": 30000,
  "rentConfidence": "Medium",
  "commute": [
   85,
   58,
   34,
   38,
   68
  ],
  "source": "Quikr, Square Yards; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Undri",
  "zone": "South",
  "lifestyle": "Quiet",
  "traffic": "Medium",
  "psfLow": 5300,
  "psfHigh": 7900,
  "rentLow": 16000,
  "rentHigh": 24000,
  "rentConfidence": "Medium",
  "commute": [
   92,
   60,
   40,
   45,
   75
  ],
  "source": "Square Yards, NoBroker; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Sinhagad Road",
  "zone": "South",
  "lifestyle": "Family",
  "traffic": "Medium",
  "psfLow": 6800,
  "psfHigh": 10300,
  "rentLow": 18000,
  "rentHigh": 28000,
  "rentConfidence": "Low",
  "commute": [
   60,
   85,
   65,
   34,
   72
  ],
  "source": "Square Yards; rent inferred; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Pune",
  "area": "Shivajinagar",
  "zone": "Central",
  "lifestyle": "Social",
  "traffic": "High",
  "psfLow": 13700,
  "psfHigh": 20000,
  "rentLow": 30000,
  "rentHigh": 45000,
  "rentConfidence": "Low",
  "commute": [
   50,
   45,
   38,
   12,
   37
  ],
  "source": "NoBroker, Square Yards (Model Colony); Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Satellite",
  "zone": "West",
  "lifestyle": "Social",
  "traffic": "High",
  "psfLow": 5900,
  "psfHigh": 8600,
  "rentLow": 20000,
  "rentHigh": 35000,
  "rentConfidence": "Medium",
  "commute": [
   52,
   13,
   48,
   14,
   21
  ],
  "source": "NoBroker, Square Yards; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Bodakdev",
  "zone": "West",
  "lifestyle": "Social",
  "traffic": "High",
  "psfLow": 6800,
  "psfHigh": 10500,
  "rentLow": 24000,
  "rentHigh": 35000,
  "rentConfidence": "Medium",
  "commute": [
   42,
   17,
   38,
   8,
   26
  ],
  "source": "Square Yards, NoBroker; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Prahlad Nagar",
  "zone": "West",
  "lifestyle": "Social",
  "traffic": "High",
  "psfLow": 6500,
  "psfHigh": 10000,
  "rentLow": 22000,
  "rentHigh": 34000,
  "rentConfidence": "Medium",
  "commute": [
   50,
   6,
   48,
   17,
   27
  ],
  "source": "Square Yards, Housing.com, Square Yards cost-of-living; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Thaltej",
  "zone": "West",
  "lifestyle": "Social",
  "traffic": "Medium",
  "psfLow": 6500,
  "psfHigh": 10000,
  "rentLow": 22000,
  "rentHigh": 34000,
  "rentConfidence": "Medium",
  "commute": [
   45,
   20,
   42,
   3,
   28
  ],
  "source": "NoBroker, Housing.com; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Vastrapur",
  "zone": "West",
  "lifestyle": "Social",
  "traffic": "Medium",
  "psfLow": 6400,
  "psfHigh": 9500,
  "rentLow": 23000,
  "rentHigh": 38000,
  "rentConfidence": "High",
  "commute": [
   48,
   16,
   45,
   12,
   14
  ],
  "source": "Square Yards; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Sindhu Bhavan Road",
  "zone": "West",
  "lifestyle": "Luxury",
  "traffic": "Low",
  "psfLow": 7700,
  "psfHigh": 11800,
  "rentLow": 23000,
  "rentHigh": 38000,
  "rentConfidence": "Low",
  "commute": [
   45,
   15,
   42,
   6,
   28
  ],
  "source": "NoBroker, Square Yards; rent inferred; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Bopal",
  "zone": "West",
  "lifestyle": "Quiet",
  "traffic": "Low",
  "psfLow": 4500,
  "psfHigh": 6500,
  "rentLow": 17000,
  "rentHigh": 26000,
  "rentConfidence": "Medium",
  "commute": [
   60,
   22,
   58,
   20,
   43
  ],
  "source": "Square Yards, Housing.com; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "South Bopal",
  "zone": "West",
  "lifestyle": "Quiet",
  "traffic": "Low",
  "psfLow": 4700,
  "psfHigh": 6900,
  "rentLow": 18000,
  "rentHigh": 28000,
  "rentConfidence": "Medium",
  "commute": [
   60,
   18,
   58,
   21,
   43
  ],
  "source": "Square Yards, Housing.com; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Shela",
  "zone": "West",
  "lifestyle": "Quiet",
  "traffic": "Low",
  "psfLow": 4400,
  "psfHigh": 6200,
  "rentLow": 16000,
  "rentHigh": 25000,
  "rentConfidence": "Medium",
  "commute": [
   60,
   20,
   60,
   23,
   46
  ],
  "source": "Square Yards, Housing.com; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Shilaj",
  "zone": "West",
  "lifestyle": "Quiet",
  "traffic": "Low",
  "psfLow": 6100,
  "psfHigh": 6200,
  "rentLow": 23000,
  "rentHigh": 27500,
  "rentConfidence": "Medium",
  "commute": [
   52,
   30,
   48,
   14,
   43
  ],
  "source": "Square Yards; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Makarba",
  "zone": "West",
  "lifestyle": "Balanced",
  "traffic": "Low",
  "psfLow": 5600,
  "psfHigh": 8200,
  "rentLow": 20000,
  "rentHigh": 29000,
  "rentConfidence": "Medium",
  "commute": [
   60,
   12,
   55,
   26,
   37
  ],
  "source": "Square Yards; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Navrangpura",
  "zone": "Central",
  "lifestyle": "Social",
  "traffic": "High",
  "psfLow": 5900,
  "psfHigh": 9100,
  "rentLow": 20000,
  "rentHigh": 30000,
  "rentConfidence": "Medium",
  "commute": [
   50,
   32,
   50,
   24,
   6
  ],
  "source": "Square Yards; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Paldi",
  "zone": "Central",
  "lifestyle": "Convenience",
  "traffic": "High",
  "psfLow": 5500,
  "psfHigh": 8000,
  "rentLow": 18000,
  "rentHigh": 28000,
  "rentConfidence": "Medium",
  "commute": [
   55,
   26,
   58,
   29,
   12
  ],
  "source": "Square Yards; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Maninagar",
  "zone": "East",
  "lifestyle": "Convenience",
  "traffic": "Medium",
  "psfLow": 5300,
  "psfHigh": 5500,
  "rentLow": 15000,
  "rentHigh": 23000,
  "rentConfidence": "Low",
  "commute": [
   62,
   45,
   65,
   50,
   26
  ],
  "source": "Square Yards; rent inferred; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Chandkheda",
  "zone": "North",
  "lifestyle": "Balanced",
  "traffic": "Medium",
  "psfLow": 3800,
  "psfHigh": 5600,
  "rentLow": 14000,
  "rentHigh": 21000,
  "rentConfidence": "Low",
  "commute": [
   32,
   45,
   32,
   39,
   31
  ],
  "source": "Square Yards; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Motera",
  "zone": "North",
  "lifestyle": "Balanced",
  "traffic": "Medium",
  "psfLow": 4100,
  "psfHigh": 6000,
  "rentLow": 15000,
  "rentHigh": 22000,
  "rentConfidence": "Low",
  "commute": [
   30,
   48,
   28,
   46,
   34
  ],
  "source": "Square Yards; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Gota",
  "zone": "North",
  "lifestyle": "Budget",
  "traffic": "Low",
  "psfLow": 5300,
  "psfHigh": 5700,
  "rentLow": 16000,
  "rentHigh": 24000,
  "rentConfidence": "Low",
  "commute": [
   39,
   23,
   36,
   18,
   32
  ],
  "source": "Square Yards, Housing.com; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Vastral",
  "zone": "East",
  "lifestyle": "Budget",
  "traffic": "Low",
  "psfLow": 3100,
  "psfHigh": 4500,
  "rentLow": 11000,
  "rentHigh": 16000,
  "rentConfidence": "Low",
  "commute": [
   48,
   70,
   68,
   75,
   48
  ],
  "source": "Square Yards, Homebazaar; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Nikol",
  "zone": "East",
  "lifestyle": "Budget",
  "traffic": "Low",
  "psfLow": 3300,
  "psfHigh": 4700,
  "rentLow": 12000,
  "rentHigh": 17000,
  "rentConfidence": "Low",
  "commute": [
   34,
   78,
   50,
   72,
   52
  ],
  "source": "Homebazaar; Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "GIFT City",
  "zone": "GIFT",
  "lifestyle": "Quiet",
  "traffic": "Low",
  "psfLow": 9000,
  "psfHigh": 11000,
  "rentLow": 35000,
  "rentHigh": 50000,
  "rentConfidence": "Low",
  "commute": [
   3,
   58,
   23,
   52,
   58
  ],
  "source": "To verify locally (Anup); Dec 2026 portal cross-check (indicative)"
 },
 {
  "city": "Ahmedabad",
  "area": "Gandhinagar",
  "zone": "GIFT",
  "lifestyle": "Quiet",
  "traffic": "Low",
  "psfLow": 4100,
  "psfHigh": 6200,
  "rentLow": 15000,
  "rentHigh": 24000,
  "rentConfidence": "Low",
  "commute": [
   21,
   50,
   10,
   45,
   58
  ],
  "source": "To verify locally (Anup); Dec 2026 portal cross-check (indicative)"
 }
];
