const steps = [
  ["2020 to 2024", "Computer Science degree", "M.E.T Academy, Mansoura. Grade very good, graduation project excellent."],
  ["Sep to Oct 2023", "Flutter trainee, Eraasoft", "Four projects in one month with GitHub and Trello."],
  ["2024 to now", "Freelance Flutter developer", "Remote client work."],
  ["Apr 2026 to now", "Flutter developer, TechnoWebMasr", "Seven production apps built, extended and maintained."],
  ["Next", "Your team", "Junior to mid-level Flutter role, in Egypt or remote."],
];

export function Timeline() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="mx-auto max-w-6xl border-t border-line px-5 py-28 md:px-12">
      <h2 id="journey-title" className="text-sm font-normal uppercase tracking-[0.25em] text-accent">Journey</h2>
      <ol className="relative mt-14 space-y-14 pl-10">
        <span aria-hidden="true" className="absolute inset-y-0 left-[5px] w-px bg-line" />
        <span aria-hidden="true" data-line className="absolute inset-y-0 left-1 w-[3px] origin-top bg-accent" />
        {steps.map(([when, title, text]) => (
          <li key={title} data-step className="relative">
            <span aria-hidden="true" className="absolute -left-10 top-1 size-3 rounded-full border-2 border-accent bg-ink" />
            <p className="text-sm text-accent">{when}</p>
            <h3 className="mt-1 text-2xl font-black uppercase md:text-3xl">{title}</h3>
            <p className="mt-2 text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
