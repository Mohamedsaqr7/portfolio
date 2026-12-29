import { Reveal } from "./Motion";

const groups = [
  {
    eyebrow: "Core",
    title: "Product engineering",
    description: "The stack I run day to day, end to end.",
    skills: ["Flutter", "Dart", "Riverpod", "go_router", "Isar", "Platform channels"],
  },
  {
    eyebrow: "Backend",
    title: "Enough server to be useful",
    description: "I can own the whole path from tap to database row.",
    skills: ["Firebase", "PostgreSQL", "Cloud Functions", "REST & GraphQL", "Redis"],
  },
  {
    eyebrow: "Platform",
    title: "Shipping & operations",
    description: "Fastlane, CI, observability and the boring reliability work.",
    skills: ["Fastlane", "GitHub Actions", "Sentry", "Crashlytics", "Docker"],
  },
  {
    eyebrow: "Design",
    title: "Design-side fluency",
    description: "Enough Figma to keep the design system honest in code.",
    skills: ["Figma", "Design tokens", "Accessibility", "Motion design"],
  },
];

export function SkillGroups() {
  return (
    <Reveal className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {groups.map((g) => (
        <div key={g.eyebrow} className="rounded-3xl border border-line bg-panel p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-accent">{g.eyebrow}</p>
          <h3 className="mt-3 text-lg font-black uppercase">{g.title}</h3>
          <p className="mt-2 text-sm text-muted">{g.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {g.skills.map((s) => (
              <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-paper">{s}</li>
            ))}
          </ul>
        </div>
      ))}
    </Reveal>
  );
}
