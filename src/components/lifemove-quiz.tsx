"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/contact";
import { track } from "@/lib/analytics";
import { DATA_AS_OF, HUBS, type City, type Lifestyle, type Level } from "@/lib/lifemove/data";
import { LifeMoveField } from "@/components/lifemove-field";
import { EDU_NOTE, PRIORITY_WEIGHTS, buyVerdict, rankAll, stories, type Answers, type Goal, type Priority, type JobStability, type RiskAppetite, type BuyIntent } from "@/lib/lifemove/score";

const inr = (n: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(n));

const LIFESTYLES: { v: Lifestyle; label: string; note: string }[] = [
  { v: "Quiet", label: "Quiet and green", note: "Calmer streets, newer layouts" },
  { v: "Social", label: "Busy and social", note: "Cafes, malls, nightlife nearby" },
  { v: "Family", label: "Family and schools", note: "Established, schools close by" },
  { v: "Convenience", label: "Everything close", note: "Shops, metro, daily needs" },
  { v: "Budget", label: "Lowest cost", note: "Stretch the rent as far as possible" },
  { v: "Luxury", label: "Premium", note: "High-end towers and locations" },
];
const TRAFFIC: { v: Level; label: string }[] = [
  { v: "Low", label: "I want low-traffic areas" },
  { v: "Medium", label: "Some traffic is fine" },
  { v: "High", label: "Traffic does not bother me" },
];

const initial: Answers = {
  city: "Pune", hubIndex: 0, income: 100000, goal: "rent", rentBudget: 30000, maxCommute: 30, priority: "balanced",
  lifestyle: "Convenience", trafficTolerance: "Medium", savings: 1500000, existingEmi: 0, stayYears: 5,
  jobStability: "Stable", riskAppetite: "Moderate", buyIntent: "Soon",
};

function Chip({ active, onClick, children, sub }: { active: boolean; onClick: () => void; children: React.ReactNode; sub?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`text-left rounded-xl border px-4 py-3 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
        active ? "border-secondary bg-secondary/10" : "border-border bg-background hover:border-secondary/60"
      }`}
    >
      <span className="block font-body text-sm font-semibold text-primary">{children}</span>
      {sub && <span className="block font-body text-xs text-muted-foreground mt-0.5">{sub}</span>}
    </button>
  );
}

function Slider({ label, value, min, max, step, onChange, fmt }: {
  label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; fmt: (n: number) => string;
}) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <label className="font-body text-sm font-semibold text-primary">{label}</label>
        <span className="font-heading font-semibold text-secondary">{fmt(value)}</span>
      </div>
      <input type="range" aria-label={label} min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-secondary" />
    </div>
  );
}

export function LifeMoveQuiz() {
  const [a, setA] = useState<Answers>(initial);
  const [step, setStep] = useState(0);
  const set = <K extends keyof Answers>(k: K, v: Answers[K]) => setA((p) => ({ ...p, [k]: v }));

  const steps = ["city", "hub", "income", "goal", "budget", "commute", "priority", "lifestyle", "traffic", ...(a.goal === "buy" ? ["buy", "buy2"] : [])];
  const done = step >= steps.length;
  const current = steps[step];

  const ranked = useMemo(() => (done ? rankAll(a) : []), [done, a]);
  const results = useMemo(() => ranked.slice(0, 3), [ranked]);
  const cards = useMemo(() => stories(results, a), [results, a]);
  const verdict = useMemo(() => (done && a.goal === "buy" && results[0] ? buyVerdict(a, results[0]) : null), [done, a, results]);

  const go = (n: number) => {
    setStep(n);
    if (n >= steps.length) track("lifemove_complete", { city: a.city, goal: a.goal });
  };

  const summary = () =>
    `Hi Assetzpro, I used the area finder. City: ${a.city}. Works near ${HUBS[a.city][a.hubIndex]}. Income ₹${inr(a.income)}/month. Goal: ${a.goal}. ` +
    `Rent budget ₹${inr(a.rentBudget)}. Max commute ${a.maxCommute} min. Lifestyle: ${a.lifestyle}. ` +
    `Top areas: ${results.map((r) => r.area.area).join(", ")}. Can you show me options?`;

  return (
    <div className={`${done ? "max-w-6xl" : "max-w-3xl"} mx-auto px-4 sm:px-6`}>
      <div className="bg-background border border-border rounded-2xl p-6 md:p-10">
        {!done && (
          <>
            <p className="font-body text-xs text-muted-foreground mb-4" aria-live="polite">Question {step + 1} of {steps.length}</p>
            <div className="min-h-[260px] space-y-6">
              {current === "city" && (
                <>
                  <h2 className="font-heading text-xl font-semibold text-primary">Which city are you moving to?</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {(["Pune", "Ahmedabad"] as City[]).map((c) => (
                      <Chip key={c} active={a.city === c} onClick={() => setA((p) => ({ ...p, city: c, hubIndex: 0 }))}>{c}</Chip>
                    ))}
                  </div>
                </>
              )}
              {current === "hub" && (
                <>
                  <h2 className="font-heading text-xl font-semibold text-primary">Where will you work?</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {HUBS[a.city].map((h, i) => (
                      <Chip key={h} active={a.hubIndex === i} onClick={() => set("hubIndex", i)}>{h}</Chip>
                    ))}
                  </div>
                </>
              )}
              {current === "income" && (
                <>
                  <h2 className="font-heading text-xl font-semibold text-primary">What is your household monthly take-home?</h2>
                  <Slider label="Monthly take-home" value={a.income} min={30000} max={500000} step={5000} onChange={(n) => set("income", n)} fmt={(n) => `₹${inr(n)}`} />
                </>
              )}
              {current === "goal" && (
                <>
                  <h2 className="font-heading text-xl font-semibold text-primary">Are you looking to rent or buy?</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {([["rent", "Rent a home"], ["buy", "Buy a home"]] as [Goal, string][]).map(([v, l]) => (
                      <Chip key={v} active={a.goal === v} onClick={() => set("goal", v)}>{l}</Chip>
                    ))}
                  </div>
                </>
              )}
              {current === "budget" && (
                <>
                  <h2 className="font-heading text-xl font-semibold text-primary">What monthly rent suits you for a 2BHK?</h2>
                  <Slider label="Monthly rent budget" value={a.rentBudget} min={10000} max={80000} step={1000} onChange={(n) => set("rentBudget", n)} fmt={(n) => `₹${inr(n)}`} />
                  <p className="font-body text-xs text-muted-foreground">If you plan to buy, this is what you would pay in rent meanwhile. It also ranks areas by affordability.</p>
                </>
              )}
              {current === "commute" && (
                <>
                  <h2 className="font-heading text-xl font-semibold text-primary">How long a one-way commute is acceptable?</h2>
                  <Slider label="Maximum commute" value={a.maxCommute} min={10} max={75} step={5} onChange={(n) => set("maxCommute", n)} fmt={(n) => `${n} min`} />
                </>
              )}
              {current === "priority" && (
                <>
                  <h2 className="font-heading text-xl font-semibold text-primary">What matters more, time or money?</h2>
                  <div className="grid gap-3">
                    {([["time", "Time first", "A short commute matters more than rent"], ["balanced", "Balance both", "Weigh commute and rent equally"], ["money", "Money first", "A lower rent matters more than commute"]] as [Priority, string, string][]).map(([v, l, n]) => (
                      <Chip key={v} active={a.priority === v} onClick={() => set("priority", v)} sub={n}>{l}</Chip>
                    ))}
                  </div>
                </>
              )}
              {current === "lifestyle" && (
                <>
                  <h2 className="font-heading text-xl font-semibold text-primary">What should the neighbourhood feel like?</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {LIFESTYLES.map((l) => (
                      <Chip key={l.v} active={a.lifestyle === l.v} onClick={() => set("lifestyle", l.v)} sub={l.note}>{l.label}</Chip>
                    ))}
                  </div>
                </>
              )}
              {current === "traffic" && (
                <>
                  <h2 className="font-heading text-xl font-semibold text-primary">How do you feel about traffic near home?</h2>
                  <div className="grid gap-3">
                    {TRAFFIC.map((t) => (
                      <Chip key={t.v} active={a.trafficTolerance === t.v} onClick={() => set("trafficTolerance", t.v)}>{t.label}</Chip>
                    ))}
                  </div>
                </>
              )}
              {current === "buy" && (
                <>
                  <h2 className="font-heading text-xl font-semibold text-primary">A few details to check if buying makes sense</h2>
                  <Slider label="Savings available for a down payment" value={a.savings} min={0} max={10000000} step={100000} onChange={(n) => set("savings", n)} fmt={(n) => `₹${inr(n / 100000)} lakh`} />
                  <Slider label="Existing monthly EMIs" value={a.existingEmi} min={0} max={100000} step={1000} onChange={(n) => set("existingEmi", n)} fmt={(n) => `₹${inr(n)}`} />
                  <Slider label="How long will you stay?" value={a.stayYears} min={1} max={15} step={1} onChange={(n) => set("stayYears", n)} fmt={(n) => `${n} yr`} />
                </>
              )}
              {current === "buy2" && (
                <>
                  <h2 className="font-heading text-xl font-semibold text-primary">Three more questions about buying</h2>
                  <div>
                    <p className="font-body text-sm font-semibold text-primary mb-2">How secure is your job or income?</p>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {(["Stable", "Moderate", "Uncertain"] as JobStability[]).map((v) => <Chip key={v} active={a.jobStability === v} onClick={() => set("jobStability", v)}>{v}</Chip>)}
                    </div>
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-primary mb-2">How comfortable are you with a long loan?</p>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {(["Comfortable", "Moderate", "Cautious"] as RiskAppetite[]).map((v) => <Chip key={v} active={a.riskAppetite === v} onClick={() => set("riskAppetite", v)}>{v}</Chip>)}
                    </div>
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-primary mb-2">When do you plan to buy?</p>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {([["Soon", "Within a year"], ["Later", "In 1 to 3 years"], ["Exploring", "Just exploring"]] as [BuyIntent, string][]).map(([v, l]) => <Chip key={v} active={a.buyIntent === v} onClick={() => set("buyIntent", v)}>{l}</Chip>)}
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className="flex justify-between mt-8">
              <Button type="button" variant="outline" disabled={step === 0} onClick={() => go(step - 1)}><ArrowLeft className="w-4 h-4 mr-1" aria-hidden="true" />Back</Button>
              <Button type="button" onClick={() => go(step + 1)}>{step === steps.length - 1 ? "Show my areas" : "Next"}<ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" /></Button>
            </div>
          </>
        )}

        {done && (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start">
            <div className="flex flex-col gap-8">
              <div className="order-1">
                <h2 className="font-heading text-2xl font-semibold text-primary">Your three closest fits in {a.city}</h2>
                <p className="font-body text-sm text-muted-foreground mt-1">Match score is an Assetzpro 0 to 100 estimate from commute time, rent fit, lifestyle and traffic. You weigh commute {PRIORITY_WEIGHTS[a.priority].commute} and rent {PRIORITY_WEIGHTS[a.priority].budget}.</p>
                <p className="font-body text-xs text-muted-foreground mt-2 rounded-lg bg-secondary/10 px-3 py-2">{EDU_NOTE}</p>
              </div>

              <details open className="rounded-xl bg-secondary/10 p-4 order-3 lg:order-2">
                <summary className="font-heading text-base font-semibold text-primary cursor-pointer">Try different answers</summary>
                <div className="mt-4 space-y-5">
                  <div>
                    <p className="font-body text-sm font-semibold text-primary mb-2">City</p>
                    <div className="grid grid-cols-2 gap-2">
                      {(["Pune", "Ahmedabad"] as City[]).map((c) => (
                        <Chip key={c} active={a.city === c} onClick={() => setA((p) => ({ ...p, city: c, hubIndex: 0 }))}>{c}</Chip>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="font-body text-sm font-semibold text-primary" htmlFor="lm-hub">Workplace area</label>
                    <select id="lm-hub" value={a.hubIndex} onChange={(e) => set("hubIndex", Number(e.target.value))} className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-2.5 font-body text-sm">
                      {HUBS[a.city].map((h, i) => <option key={h} value={i}>{h}</option>)}
                    </select>
                  </div>
                  <Slider label="Monthly rent for a 2BHK" value={a.rentBudget} min={10000} max={80000} step={1000} onChange={(n) => set("rentBudget", n)} fmt={(n) => `₹${inr(n)}`} />
                  <Slider label="Longest one-way commute" value={a.maxCommute} min={10} max={90} step={5} onChange={(n) => set("maxCommute", n)} fmt={(n) => `${n} min`} />
                  <div>
                    <p className="font-body text-sm font-semibold text-primary mb-2">Time or money first?</p>
                    <div className="grid grid-cols-3 gap-2">
                      {([["time", "Time first"], ["balanced", "Balance both"], ["money", "Money first"]] as [Priority, string][]).map(([v, l]) => <Chip key={v} active={a.priority === v} onClick={() => set("priority", v)}>{l}</Chip>)}
                    </div>
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-primary mb-2">Rent or buy</p>
                    <div className="grid grid-cols-2 gap-2">
                      {([["rent", "Rent"], ["buy", "Buy"]] as [Goal, string][]).map(([v, l]) => <Chip key={v} active={a.goal === v} onClick={() => set("goal", v)}>{l}</Chip>)}
                    </div>
                  </div>
                </div>
              </details>

              <ol className="space-y-5 order-2 lg:order-3">
                {results.map((r, i) => (
                  <li key={r.area.area} className={`rounded-xl p-5 border ${i === 0 ? "border-2 border-[#c9a227]" : "border-border"}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-body text-xs text-muted-foreground">#{i + 1} · {r.area.zone} {a.city}{r.similarToTop ? " · similar fit to #1" : ""}</p>
                        {cards[i]?.label && <p className="font-body text-xs font-semibold text-emerald-700 mt-0.5">{cards[i].label}</p>}
                        <h3 className="font-heading text-lg font-semibold text-primary">{r.area.area}</h3>
                      </div>
                      <p className="font-heading text-2xl font-semibold text-secondary" aria-label={`Match score ${r.score} out of 100`}>{r.score}<span className="text-sm text-muted-foreground">/100</span></p>
                    </div>
                    <div className="h-1.5 rounded-full bg-secondary/15 mt-3" aria-hidden="true"><div className="h-1.5 rounded-full bg-secondary" style={{ width: `${r.score}%` }} /></div>
                    <ul className="list-disc pl-5 mt-3 space-y-1 font-body text-sm text-foreground/90">
                      {(cards[i]?.lines ?? r.reasons).map((x) => <li key={x}>{x}</li>)}
                    </ul>
                    <p className="font-body text-sm mt-3">{r.commuteMin} min to {HUBS[a.city][a.hubIndex]} · 2BHK ₹{inr(r.area.rentLow)}–{inr(r.area.rentHigh)} a month · asking about ₹{inr(r.area.psfLow)}–{inr(r.area.psfHigh)} per sq ft.</p>
                    {r.cautions.length > 0 && (
                      <ul className="list-disc pl-5 mt-2 space-y-1 font-body text-xs text-muted-foreground">
                        {r.cautions.map((x) => <li key={x}>{x}</li>)}
                      </ul>
                    )}
                    <a className="inline-flex items-center gap-1 mt-3 font-body text-sm font-semibold text-secondary underline"
                      href={`https://www.google.com/maps/search/${encodeURIComponent(`${r.area.area} ${a.city}`)}`} target="_blank" rel="noopener noreferrer">
                      <MapPin className="w-4 h-4" aria-hidden="true" />View on map
                    </a>
                  </li>
                ))}
              </ol>

              {verdict && (
                <div className="rounded-xl bg-secondary/10 p-5 order-4">
                  <h3 className="font-heading text-lg font-semibold text-primary">Rent or buy: {verdict.verdict} ({verdict.readiness}/100)</h3>
                  <p className="font-body text-xs text-muted-foreground mt-1">{EDU_NOTE}</p>
                  <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 font-body text-xs text-muted-foreground">{verdict.parts.map((p) => <li key={p.label}>{p.label}: {p.got}/{p.of}</li>)}</ul>
                  <ul className="list-disc pl-5 mt-3 space-y-1 font-body text-sm">{verdict.details.map((x) => <li key={x}>{x}</li>)}</ul>
                  <p className="font-body text-xs text-muted-foreground mt-2">Assumes no price growth. A lender sets its own eligibility.</p>
                </div>
              )}

              <div className="flex flex-wrap gap-3 order-5">
                <Button asChild>
                  <a href={whatsappLink(summary())} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { source: "lifemove" })}>
                    <MessageCircle className="w-4 h-4 mr-1" aria-hidden="true" />Talk to us on WhatsApp
                  </a>
                </Button>
                <Button type="button" variant="outline" onClick={() => { setStep(0); setA(initial); }}>Start again</Button>
              </div>

              <p className="font-body text-xs text-muted-foreground order-6">
                Indicative asking prices and rents from public portals, checked {DATA_AS_OF}. Commute times are Google Maps typical-traffic midpoints (weekday 9:30 am) and vary by route and hour. Nothing you enter is stored.
              </p>
            </div>
            <div className="lg:sticky lg:top-24">
              <LifeMoveField all={ranked} a={a} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
