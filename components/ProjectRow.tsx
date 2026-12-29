import Image from "next/image";
import { hasAsset } from "@/lib/asset";
import type { Project } from "@/lib/projects";
import { Scene } from "./Scene";

/** Each app gets its own container shape and layout. */
const looks: Record<Project["kind"], { box: string; art: string; phone: string }> = {
  map: { box: "rounded-3xl border border-line md:grid-cols-2", art: "bg-panel", phone: "" },
  receipt: { box: "border-2 border-dashed border-line md:grid-cols-2", art: "md:order-2", phone: "translate-x-8 rotate-3" },
  radar: { box: "rounded-[3rem] border border-line bg-panel md:grid-cols-2", art: "", phone: "" },
  road: { box: "border-y-4 border-accent text-center", art: "h-[460px]", phone: "-mb-32" },
  air: { box: "rounded-t-[12rem] rounded-b-3xl border border-line md:grid-cols-2", art: "md:order-2", phone: "" },
  inbox: { box: "rounded-3xl rounded-bl-none border-2 border-accent md:grid-cols-[0.9fr_1.1fr]", art: "", phone: "" },
  pharmacy: { box: "rounded-3xl bg-panel md:grid-cols-2", art: "md:order-2", phone: "-rotate-3" },
};

export function ProjectRow({ project, index }: { project: Project; index: number }) {
  const file = `shots/${project.shot}`;
  const look = looks[project.kind];
  const centred = project.kind === "road";
  const mark = project.logo.replace(/\.\w+$/, "");
  return (
    <article data-card data-brand={mark} className={`mb-12 grid overflow-hidden md:mb-20 ${look.box}`}>
      {/* large, faint copy of the app's own logo */}
      <div aria-hidden className="pointer-events-none absolute -bottom-6 -right-10 h-[65%] w-[75%] -rotate-12 opacity-[0.11] md:w-[55%]">
        <Image src={`/marks/${mark}.png`} alt="" fill sizes="700px" className="object-contain" />
      </div>
      <div className={`relative flex min-h-[490px] items-center justify-center overflow-hidden py-8 ${look.art}`}>
        <Scene kind={project.kind} />
        <div data-phone className="relative">
          <div className={`w-[min(52vw,215px)] rounded-[2.2rem] border border-[#3a3936] bg-black p-2 ${look.phone}`}>
            <div className="relative aspect-[9/19] overflow-hidden rounded-[1.7rem] bg-[#161615]">
              {hasAsset(file) ? (
                <Image src={`/${file}`} alt={`${project.name} app screen`} fill sizes="215px" className="object-cover object-top" />
              ) : (
                <div className={`absolute inset-0 flex flex-col items-center gap-5 bg-white px-4 text-center ${centred ? "justify-start pt-20" : "justify-center"}`}>
                  <div className="relative h-32 w-full">
                    <Image src={`/logos/${project.logo}`} alt={`${project.name} logo`} fill sizes="180px" className="object-contain" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={`relative flex flex-col justify-center gap-4 p-6 md:p-11 ${centred ? "items-center pt-8" : ""}`}>
        <p data-text className="text-6xl font-black text-accent">{String(index + 1).padStart(2, "0")}</p>
        <h3 data-text className="text-2xl font-black uppercase md:text-4xl">{project.name}</h3>
        <p data-text className="text-xl leading-snug md:text-2xl">{project.problem}</p>
        <p data-text className="leading-relaxed text-muted">{project.built}</p>
        <ul data-text aria-label="Stack" className={`flex flex-wrap gap-2 ${centred ? "justify-center" : ""}`}>
          {project.stack.map((s) => (<li key={s} className="rounded-full border border-line px-3 py-1 text-sm">{s}</li>))}
        </ul>
        {project.links.length > 0 && (
          <ul data-text aria-label="Links" className="flex flex-wrap gap-3">
            {project.links.map((l) => l.href && (
              <li key={l.label}>
                <a className="inline-flex min-h-11 items-center rounded-full border border-accent px-5 text-sm hover:bg-accent hover:text-ink" href={l.href} target="_blank" rel="noreferrer">
                  {l.label}<span className="sr-only"> for {project.name} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
