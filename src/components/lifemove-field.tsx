"use client";

import { useState } from "react";
import { HUBS } from "@/lib/lifemove/data";
import { AREA_COORDS, HUB_COORDS } from "@/lib/lifemove/coords";
import type { Answers, AreaResult } from "@/lib/lifemove/score";

const GOLD = "#c9a227";
const BLUE = "#1d4ed8";
const inr = (n: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(n));

/** Plots every area in the city: minutes to the workplace area against typical 2BHK rent, or a schematic map. */
export function LifeMoveField({ all, a }: { all: AreaResult[]; a: Answers }) {
  const [view, setView] = useState<"chart" | "map">("chart");
  const top = all.slice(0, 3);
  const topIdx = new Map(top.map((r, i) => [r.area.area, i + 1]));
  const hub = HUBS[a.city][a.hubIndex];
  const fits = all.filter((r) => r.withinLimit && r.area.rentLow <= a.rentBudget);

  return (
    <section aria-label="Your field of areas" className="rounded-2xl border border-border bg-background p-5">
      <h3 className="font-heading text-lg font-semibold text-primary">Your field</h3>
      <p className="font-body text-sm text-muted-foreground mt-1">
        <strong>{fits.length} of {all.length}</strong> areas fit your commute and rent limits. Your three closest fits are marked in gold.
      </p>
      <div role="tablist" aria-label="Chart or map" className="inline-flex rounded-xl bg-secondary/10 p-1 mt-4">
        {(["chart", "map"] as const).map((v) => (
          <button key={v} type="button" role="tab" aria-selected={view === v} onClick={() => setView(v)}
            className={`px-4 py-1.5 rounded-lg font-body text-sm font-semibold ${view === v ? "bg-background shadow text-primary" : "text-muted-foreground"}`}>
            {v === "chart" ? "Chart" : "Map"}
          </button>
        ))}
      </div>
      <div className="mt-3">{view === "chart" ? <Chart all={all} a={a} hub={hub} topIdx={topIdx} /> : <MapView all={all} a={a} hub={hub} top={top} />}</div>
      <ul className="flex flex-wrap gap-x-5 gap-y-1 mt-3 font-body text-xs text-muted-foreground">
        <li><span style={{ background: BLUE }} className="inline-block w-2.5 h-2.5 rounded-full mr-1.5" />Fits your limits</li>
        <li><span className="inline-block w-2.5 h-2.5 rounded-full mr-1.5 border border-foreground/60" />Outside them</li>
        <li><span style={{ background: GOLD }} className="inline-block w-2.5 h-2.5 rounded-full mr-1.5" />Your three closest fits</li>
      </ul>
      <p className="font-body text-xs text-muted-foreground mt-2">
        {view === "chart"
          ? "Each dot is an area. The line through it shows the typical 2BHK rent range. Shaded green is where both your limits are met."
          : "Pins are approximate and zoomed to your commute range. Dashed lines are straight lines, not routes. Minutes are Google Maps typical-traffic midpoints (weekday 9:30 am)."}
      </p>
    </section>
  );
}

function Chart({ all, a, hub, topIdx }: { all: AreaResult[]; a: Answers; hub: string; topIdx: Map<string, number> }) {
  const W = 560, H = 380, L = 52, R = 14, T = 14, B = 44;
  const maxX = Math.max(60, Math.ceil(Math.max(...all.map((r) => r.commuteMin), a.maxCommute) / 15) * 15);
  const maxY = Math.max(60000, Math.ceil(Math.max(...all.map((r) => r.area.rentHigh), a.rentBudget) / 10000) * 10000);
  const x = (m: number) => L + (m / maxX) * (W - L - R);
  const y = (v: number) => T + (1 - v / maxY) * (H - T - B);
  const xt = Array.from({ length: maxX / 15 + 1 }, (_, i) => i * 15);
  const yt = Array.from({ length: maxY / 10000 + 1 }, (_, i) => i * 10000);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Minutes to ${hub} against monthly 2BHK rent for every area, with your limits marked`} className="w-full h-auto">
      {yt.map((v) => <g key={v}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#e5e7eb" /><text x={L - 6} y={y(v) + 4} fontSize="11" textAnchor="end" fill="#6b7280">{v ? `₹${v / 1000}k` : "0"}</text></g>)}
      {xt.map((m) => <g key={m}><line y1={T} y2={H - B} x1={x(m)} x2={x(m)} stroke="#f1f5f9" /><text x={x(m)} y={H - B + 16} fontSize="11" textAnchor="middle" fill="#6b7280">{m}</text></g>)}
      <rect x={L} y={y(a.rentBudget)} width={x(Math.min(a.maxCommute, maxX)) - L} height={y(0) - y(a.rentBudget)} fill="#16a34a" opacity="0.1" />
      <line x1={x(a.maxCommute)} x2={x(a.maxCommute)} y1={T} y2={H - B} stroke={BLUE} strokeDasharray="4 3" />
      <text x={x(a.maxCommute) + 4} y={T + 10} fontSize="10" fontWeight="600" fill={BLUE}>Your limit {a.maxCommute} min</text>
      <line x1={L} x2={W - R} y1={y(a.rentBudget)} y2={y(a.rentBudget)} stroke="#15803d" strokeDasharray="4 3" />
      <text x={W - R} y={y(a.rentBudget) - 4} fontSize="10" fontWeight="600" textAnchor="end" fill="#15803d">Your rent budget ₹{inr(a.rentBudget)}</text>
      {all.map((r) => {
        const n = topIdx.get(r.area.area);
        const fit = r.withinLimit && r.area.rentLow <= a.rentBudget;
        const cx = x(r.commuteMin), cy = y(r.rentMid);
        return (
          <g key={r.area.area}>
            <title>{`${r.area.area}: ${r.commuteMin} min, ₹${inr(r.area.rentLow)}–${inr(r.area.rentHigh)} a month`}</title>
            <line x1={cx} x2={cx} y1={y(r.area.rentLow)} y2={y(r.area.rentHigh)} stroke={n ? GOLD : "#cbd5e1"} strokeWidth="2" />
            {n ? <><circle cx={cx} cy={cy} r="9" fill={GOLD} stroke="#1f2937" /><text x={cx} y={cy + 4} fontSize="11" fontWeight="700" textAnchor="middle">{n}</text><text x={cx + 12} y={cy - 8} fontSize="11" fontWeight="600" fill="#111827">{r.area.area}</text></>
              : <circle cx={cx} cy={cy} r="4.5" fill={fit ? BLUE : "#fff"} stroke={fit ? BLUE : "#475569"} />}
          </g>
        );
      })}
      <text x={(L + W - R) / 2} y={H - 6} fontSize="11" fontWeight="600" textAnchor="middle" fill="#374151">Minutes to {hub}</text>
    </svg>
  );
}

function MapView({ all, a, hub, top }: { all: AreaResult[]; a: Answers; hub: string; top: AreaResult[] }) {
  const W = 560, H = 430, P = 50;
  const hb = HUB_COORDS[a.city][a.hubIndex];
  const topNames = new Set(top.map((r) => r.area.area));
  const shown = all.filter((r) => AREA_COORDS[r.area.area] && (r.commuteMin <= a.maxCommute * 1.25 || topNames.has(r.area.area)));
  const pts = [hb, ...shown.map((r) => AREA_COORDS[r.area.area])];
  const la = pts.map((p) => p[0]), ln = pts.map((p) => p[1]);
  const k = Math.cos(((Math.min(...la) + Math.max(...la)) / 2) * (Math.PI / 180));
  const w = Math.max((Math.max(...ln) - Math.min(...ln)) * k, 0.012), h = Math.max(Math.max(...la) - Math.min(...la), 0.012);
  const sc = Math.min((W - 2 * P) / w, (H - 2 * P) / h);
  const ox = (W - w * sc) / 2, oy = (H - h * sc) / 2;
  const X = (g: number) => ox + (g - Math.min(...ln)) * k * sc;
  const Y = (t: number) => oy + (Math.max(...la) - t) * sc;
  const hx = X(hb[1]), hy = Y(hb[0]);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Map of areas around ${hub}, with your three closest fits numbered`} className="w-full h-auto rounded-xl bg-secondary/5">
      {[1, 2, 3].map((i) => <g key={i}><line x1={(W * i) / 4} x2={(W * i) / 4} y1="0" y2={H} stroke="#e2e8f0" /><line x1="0" x2={W} y1={(H * i) / 4} y2={(H * i) / 4} stroke="#e2e8f0" /></g>)}
      {top.map((r, i) => {
        const c = AREA_COORDS[r.area.area]; if (!c) return null;
        return <line key={r.area.area} x1={hx} y1={hy} x2={X(c[1])} y2={Y(c[0])} stroke="#64748b" strokeDasharray="4 3" opacity={0.7 - i * 0.1} />;
      })}
      {shown.filter((r) => !topNames.has(r.area.area)).map((r) => {
        const c = AREA_COORDS[r.area.area]; const fit = r.withinLimit && r.area.rentLow <= a.rentBudget;
        return <circle key={r.area.area} cx={X(c[1])} cy={Y(c[0])} r="5" fill={fit ? BLUE : "#fff"} stroke={fit ? BLUE : "#475569"}><title>{`${r.area.area}: ${r.commuteMin} min`}</title></circle>;
      })}
      <polygon points={`${hx},${hy - 11} ${hx + 3},${hy - 3} ${hx + 11},${hy - 3} ${hx + 5},${hy + 2} ${hx + 7},${hy + 10} ${hx},${hy + 5} ${hx - 7},${hy + 10} ${hx - 5},${hy + 2} ${hx - 11},${hy - 3} ${hx - 3},${hy - 3}`} fill={GOLD} stroke="#1f2937" />
      <text x={hx} y={hy + 26} fontSize="11" fontWeight="600" textAnchor="middle" fill="#111827">{hub} (workplace)</text>
      {top.map((r, i) => {
        const c = AREA_COORDS[r.area.area]; if (!c) return null;
        const px = X(c[1]), py = Y(c[0]);
        return (
          <g key={r.area.area}>
            <circle cx={px} cy={py} r="11" fill={GOLD} stroke="#1f2937" /><text x={px} y={py + 4} fontSize="11" fontWeight="700" textAnchor="middle">{i + 1}</text>
            <text x={px} y={py - 16} fontSize="11" fontWeight="600" textAnchor="middle" fill="#111827">{r.area.area} · {r.commuteMin} min</text>
          </g>
        );
      })}
    </svg>
  );
}
