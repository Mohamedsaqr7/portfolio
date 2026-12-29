import { Hero } from "@/components/Hero";
import { Animations } from "@/components/Animations";
import { Bot } from "@/components/Bot";
import { Bubbles } from "@/components/Bubbles";
import { SkillGroups } from "@/components/SkillGroups";
import { Space } from "@/components/Space";
import { Intro } from "@/components/Intro";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Motion";
import { Timeline } from "@/components/Timeline";
import { ProjectRow } from "@/components/ProjectRow";
import { projects } from "@/lib/projects";


const services = [
  ["Real-time and location", "Live maps, driver and rider positions, status updates that arrive without a refresh."],
  ["Offline-first data", "SQLite on the device, so the app keeps working with no signal. Sales and receipts included."],
  ["Existing codebases", "I take over existing Flutter projects and fix location race conditions, null-state crashes and Android release build failures."],
];

const heading = "text-sm font-normal uppercase tracking-[0.25em] text-accent";

export default function Page() {
  const links = [{"label": "Email", "href": "mailto:mmdsakr942@gmail.com"}, {"label": "LinkedIn", "href": "https://www.linkedin.com/in/mohamed-saqr-574943232"}, {"label": "GitHub", "href": "https://github.com/Mohamedsaqr7"}, {"label": "Behance", "href": "https://www.behance.net/mohamedsakr98"}, {"label": "CV", "href": "https://drive.google.com/file/d/1Ea3UGIXrRwimjJpHiqIwJnVFnCQJrxdC/view?usp=sharing"}];

  return (
    <>
      <a href="#work" className="sr-only z-10 bg-ink p-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to work</a>
      <Space />
      <Animations />
      <Bot />
      <Intro />
      <Nav />
      <Hero />
      <main>
        <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-5 pt-28 md:px-12">
          <h2 id="work-title" className={`${heading} pb-8`}>Selected work</h2>
          {projects.map((p, i) => (
            <ProjectRow key={p.name} project={p} index={i} />
          ))}
        </section>

        <section id="skills" aria-labelledby="do-title" className="mx-auto max-w-6xl border-t border-line px-5 py-28 md:px-12">
          <h2 id="do-title" className={heading}>What I do</h2>
          <Bubbles />
          <div className="mt-12 grid gap-14 md:grid-cols-3">
            {services.map(([title, text]) => (
              <Reveal key={title} className="space-y-4">
                <h3 className="text-2xl font-black uppercase">{title}</h3>
                <p className="leading-relaxed text-muted">{text}</p>
              </Reveal>
            ))}
          </div>
          <SkillGroups />
        </section>

        <Timeline />

        <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl border-t border-line px-5 py-28 md:px-12">
          <h2 id="about-title" className={heading}>About</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-[1fr_1.35fr]">
            <Reveal className="space-y-6">
              <p className="text-3xl font-black uppercase leading-tight md:text-4xl">Building apps that <span className="text-accent">keep working</span> when the signal drops.</p>
              <p className="leading-relaxed text-muted">I am a Flutter developer in Mansoura, Egypt, currently at TechnoWebMasr and freelancing since 2024.</p>
              <dl className="grid grid-cols-2 gap-6 border-t border-line pt-6 text-sm">
                <div><dt className="text-xs uppercase tracking-widest text-accent">Based in</dt><dd className="mt-1">Mansoura, Egypt</dd></div>
                <div><dt className="text-xs uppercase tracking-widest text-accent">Degree</dt><dd className="mt-1">Computer Science, M.E.T Academy · 2024</dd></div>
                <div><dt className="text-xs uppercase tracking-widest text-accent">Now</dt><dd className="mt-1">TechnoWebMasr · since April 2026</dd></div>
                <div><dt className="text-xs uppercase tracking-widest text-accent">Looking for</dt><dd className="mt-1">Junior to mid-level Flutter role · Egypt or remote</dd></div>
              </dl>
            </Reveal>
            <Reveal className="space-y-5 text-base leading-relaxed md:text-lg">
              <p>I have built and maintained <span className="font-medium text-paper">seven production apps</span>. Five are on Google Play and four are on the App Store. The work covers fleet tracking, ride-hailing, point of sale, booking, a travel CRM and pharmacy ordering.</p>
              <p>Three things I keep coming back to: <span className="text-paper">real-time features</span> like live driver location over Firebase, <span className="text-paper">offline storage</span> with SQLite so a shop or driver never loses data, and <span className="text-paper">fixing inherited code</span> that has grown hard to ship.</p>
              <p>I use Bloc and Cubit with Clean Architecture or MVVM, and I care about releases that behave on real devices, not just simulators.</p>
              <p>I am looking for a junior to mid-level Flutter role, in Egypt or remote.</p>
            </Reveal>
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-line px-5 py-28 md:px-12">
        <Reveal className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-black uppercase leading-tight md:text-6xl">Hiring, or stuck on an app?</h2>
          <p className="mt-6 text-lg text-muted">Send me a message and tell me what you are building.</p>
          <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-2 text-xl">
            {links.map((l) => (
              <li key={l.label}>
                <a className="link" href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </Reveal>
      </footer>
    </>
  );
}
