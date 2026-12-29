import { Reveal } from "./Motion";

const groups = [
  {
    eyebrow: "Core",
    title: "App engineering",
    description: "How apps are structured so the next developer can read them.",
    skills: ["Flutter", "Dart", "Bloc", "Cubit", "Clean Architecture", "MVVM", "SOLID", "Dependency injection"],
  },
  {
    eyebrow: "Data",
    title: "Backend and storage",
    description: "From the tap to the database row, online or not.",
    skills: ["Firebase Auth", "Realtime Database", "FCM", "Supabase", "REST APIs", "GraphQL", "SQLite", "Secure Storage"],
  },
  {
    eyebrow: "Location",
    title: "Maps and payments",
    description: "Tracking, geofences and taking money.",
    skills: ["Google Maps", "Geolocator", "Real-time tracking", "Geofencing", "Stripe", "Paymob"],
  },
  {
    eyebrow: "Delivery",
    title: "Shipping",
    description: "Testing, builds and store releases.",
    skills: ["Git", "GitHub", "Unit testing", "Gradle troubleshooting", "Google Play", "App Store"],
  },
];

export function SkillGroups() {
  return (
    <Reveal className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {groups.map((g) => (
        <div key={g.eyebrow} className="service group rounded-3xl border border-line bg-panel p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-accent">{g.eyebrow}</p>
          <h3 className="mt-3 text-lg font-black uppercase leading-tight">{g.title}</h3>
          <p className="mt-2 text-sm text-muted">{g.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {g.skills.map((s) => (
              <li key={s} className="tag rounded-full border border-line px-3 py-1 text-xs text-paper">{s}</li>
            ))}
          </ul>
        </div>
      ))}
    </Reveal>
  );
}
