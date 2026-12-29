import type { Project } from "@/lib/projects";

/** Decoration behind each phone. One idea per app. No data, no claims. */
export function Scene({ kind }: { kind: Project["kind"] }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {kind === "map" && (
        <>
          <div className="map-grid absolute inset-0" />
          <svg viewBox="0 0 400 600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full fill-none stroke-accent">
            <path data-route pathLength={1} strokeWidth="4" d="M20 560 L20 430 L120 430 L120 300 L60 300 L60 140 L250 140 L250 60 L380 60" />
          </svg>
          <span className="pulse absolute right-[5%] top-[10%] size-4 rounded-full bg-accent" />
        </>
      )}
      {kind === "receipt" && (
        <div data-receipt className="receipt absolute left-3 top-0 w-40 bg-[#efece4] px-4 pb-8 pt-6 font-sans text-[11px] uppercase leading-7 text-[#141413] md:left-8">
          {["Offline cashier", "Print: Bluetooth", "Print: Wi-Fi", "Low-stock alert", "Profit report", "Best sellers"].map((l) => (<div key={l} data-pop className="border-b border-dashed border-[#a8a499]">{l}</div>))}
        </div>
      )}
      {kind === "radar" && [0, 1, 2].map((i) => (
        <span key={i} className="radar absolute left-1/2 top-1/2 size-[520px] rounded-full border border-accent" style={{ animationDelay: `${i}s` }} />
      ))}
      {kind === "road" && (
        <>
          <div className="absolute inset-y-0 left-1/2 w-[88%] max-w-[440px] -translate-x-1/2 border-x-4 border-line" />
          <div className="lane absolute inset-y-0 left-[14%] w-1.5" />
          <div className="lane absolute inset-y-0 right-[14%] w-1.5" />
        </>
      )}
      {kind === "air" && [8, 20, 33, 68, 80, 90, 55].map((x, i) => (
        <span key={x} className="bubble absolute bottom-0 rounded-full border border-accent" style={{ left: `${x}%`, width: 16 + (i % 3) * 18, height: 16 + (i % 3) * 18, animationDelay: `${i * 0.9}s` }} />
      ))}
      {kind === "inbox" && [["WhatsApp", "left-3 top-[14%]"], ["Messenger", "right-3 top-[36%]"], ["Instagram", "left-3 top-[66%]"]].map(([name, pos]) => (
        <span key={name} data-pop className={`absolute z-10 rounded-2xl rounded-bl-none bg-accent px-4 py-2 text-sm font-black text-ink ${pos}`}>{name}</span>
      ))}
      {kind === "pharmacy" && (
        <>
          <div className="pills absolute inset-0" />
          <ol className="absolute inset-x-3 bottom-3 z-10 flex justify-between gap-2 text-xs font-black uppercase">
            {["Search", "Cart", "Coupon", "Track"].map((s) => (<li key={s} data-pop className="flex-1 rounded-full bg-accent py-2 text-center text-ink">{s}</li>))}
          </ol>
        </>
      )}
    </div>
  );
}
