import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Copy, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import CustomCursor from "@/components/CustomCursor";

const PREVIEW_URL = "https://lakshya-portfolio-gamma.vercel.app/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Lakshya Soni — Developer Portfolio",
      },
      {
        name: "description",
        content: "Explore Lakshya Soni's developer portfolio, projects and skills.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PREVIEW_URL },
      {
        property: "og:title",
        content: "Lakshya Soni — Developer Portfolio",
      },
      {
        property: "og:description",
        content: "Explore my projects, skills and developer portfolio.",
      },
      {
        property: "og:image",
        content: `${PREVIEW_URL}portface.png`,
      },
      {
        property: "og:image:alt",
        content: "Lakshya Soni portfolio preview",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:image",
        content: `${PREVIEW_URL}portface.png`,
      },
    ],
  }),
  component: Index,
});

const EMAIL = "sonilakshya0177@gmail.com";
const RESUME = "https://drive.google.com/file/d/1ZM6PvOgAFsQpUx-K_rBRpm2GLYo4OR66/view?usp=sharing";
const ROLES = ["+ frontend builder", "+ full-stack engineer", "+ cs graduate"];
const CATS = ["Full-Stack", "Frontend", "Tools"] as const;
const TECHS = ["React", "Node.js", "JavaScript"] as const;

type Project = {
  n: string;
  title: string;
  desc: string;
  tech: string[];
  badges: string[];
  repo: string;
  cats: string[];
  tags: string[];
  highlights: string[];
  features: string[];
  code: string;
};
const PROJECTS: Project[] = [
  {
    n: "01",
    title: "E-Commerce Platform",
    desc: "Full-featured web application with user authentication, dynamic product catalog, interactive cart, and payment gateway integration.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    badges: ["React", "Node.js", "Full-Stack", "MongoDB"],
    repo: "https://soniji3.github.io/Catering-Site/",
    cats: ["Full-Stack", "Frontend"],
    tags: ["React", "Node.js", "JavaScript"],
    highlights: [
      "MERN architecture: React client talking to an Express REST API",
      "MongoDB collections for users, products and orders",
      "Token-based authentication with protected routes",
    ],
    features: [
      "Sign up / sign in",
      "Filterable product catalog",
      "Persistent interactive cart",
      "Payment gateway checkout",
    ],
    code: "app.post('/api/orders', auth, async (req, res) => {\n  const order = await Order.create({\n    user: req.user.id,\n    items: req.body.items,\n  });\n  res.status(201).json(order);\n});",
  },
  {
    n: "02",
    title: "My Tooly",
    desc: "MyTooly is your one-stop destination for free, easy-to-use online tools designed to make everyday tasks faster and simpler. From productivity and text utilities to file conversion, calculators, generators, and other useful tools, MyTooly brings everything together in one convenient place. No complicated setup, no unnecessary hassle—just simple, smart, and accessible tools to help you get things done efficiently, anytime and anywhere.",
    tech: ["JavaScript (ES6+)", "HTML5", "Modern CSS"],
    badges: ["JavaScript", "Frontend", "HTML/CSS"],
    repo: "https://mytooly.vercel.app/",
    cats: ["Frontend", "Tools"],
    tags: ["JavaScript"],
    highlights: [
      "Zero-dependency vanilla JavaScript",
      "Fluid CSS grid keypad",
      "Floating-point safe evaluation",
    ],
    features: ["Full keyboard support", "Responsive layout", "Press micro-interactions"],
    code: "document.addEventListener('keydown', (e) => {\n  if (/[0-9+\\-*/.]/.test(e.key)) input(e.key);\n  if (e.key === 'Enter') evaluate();\n});",
  },
  {
    n: "03",
    title: "GitHub Repo Maker",
    desc: "Developer tool to quickly generate simulated repository structures with custom README templates and local storage persistence.",
    tech: ["React", "Modern CSS", "LocalStorage API"],
    badges: ["React", "Developer Tools", "LocalStorage"],
    repo: "https://soniji3.github.io/Catering-Site/",
    cats: ["Tools", "Frontend"],
    tags: ["React", "JavaScript"],
    highlights: [
      "Component-driven React tree builder",
      "Templated README generation",
      "State persisted to LocalStorage",
    ],
    features: ["Custom folder structures", "README templates", "Survives page reloads"],
    code: "useEffect(() => {\n  localStorage.setItem('repos', JSON.stringify(repos));\n}, [repos]);",
  },
];

const ABOUT = [
  "Full-Stack Dev",
  "React Architecture",
  "Frontend Engineering",
  "Node.js & Express",
  "Database Design",
  "Modern CSS & UI",
  "API Integration",
  "&more",
];
const STACK = [
  "React",
  "Node.js",
  "MongoDB",
  "Express",
  "Tailwind CSS",
  "Git & GitHub",
  "Figma",
  "VS Code",
];

const CERTS = [
  [
    "01",
    "Data Visualisation",
    "Forage",
    "React · Node.js · MongoDB · Express",
    "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/MyXvBcppsW2FkNYCX_ifobHAoMjQs9s6bKS_HNNN7TeEY8RHCyuEx_1743978283455_completion_certificate.pdf",
    "Verify",
  ],
  [
    "02",
    "Cybersecurity Analyst",
    "Forage",
    "JavaScript · HTML/CSS · API Integration",
    "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_HNNN7TeEY8RHCyuEx_1736670194855_completion_certificate.pdf",
    "Verify",
  ],
  [
    "03",
    "Python For Data Science",
    "Coursera",
    "Pandas · NumPy · Matplotlib · Scikit-Learn",
    "https://www.coursera.org/account/accomplishments/records/VEB8LCCTXKHV",
    "Verify",
  ],
  ["04", "BCA. Computer Science", "Rajasthan University", "2022 Graduate", "", "Distinction"],
] as const;

const mono = "font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground";

function Index() {
  const [role, setRole] = useState(0);
  const [cats, setCats] = useState<string[]>([]);
  const [techs, setTechs] = useState<string[]>([]);
  const [open, setOpen] = useState<Project | null>(null);

  useEffect(() => {
    const t = setInterval(() => setRole((r) => (r + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, []);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const filtered = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          (cats.length === 0 || p.cats.some((c) => cats.includes(c))) &&
          (techs.length === 0 || p.tags.some((t) => techs.includes(t))),
      ),
    [cats, techs],
  );
  const active = [...cats, ...techs];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast.success("Email copied to clipboard");
    } catch {
      toast.error("Couldn't copy — " + EMAIL);
    }
  };

  const chip = (on: boolean) =>
    `mx-1 my-1 inline-flex items-center rounded-full border-2 border-paper px-4 py-1 align-middle text-[0.6em] font-semibold tracking-normal transition-all duration-300 active:scale-90 ${on ? "bg-paper text-vermillion" : "bg-transparent text-paper hover:bg-paper/20"}`;
  const pillDark =
    "inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 font-medium text-carbon transition-transform active:scale-95";
  const section = "px-5 md:px-10";

  return (
    <main className="min-h-screen overflow-x-hidden">
      <CustomCursor />
      <div className="relative isolate overflow-hidden">
        {/* Shared blurred background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <div className="absolute -top-20 left-[10%] h-72 w-72 rounded-full bg-vermillion/20 blur-[100px]" />

          <div className="absolute top-[20%] right-[5%] h-96 w-96 rounded-full bg-orange-300/20 blur-[120px]" />

          <div className="absolute top-[45%] left-[40%] h-64 w-64 rounded-full bg-rose-300/20 blur-[100px]" />
        </div>
        <header
          className={`${section} relative isolate mx-auto flex max-w-[1400px] items-center justify-between overflow-hidden py-6`}
        >
          {/* Header content */}
          <a href="#about" aria-label="Home" className="relative z-10">
            <img
              src="/Logo.png"
              alt="Logo"
              className="h-30 w-auto object-contain border-2 border-transparent transition-all duration-300 hover:border-[#DB4C32]"
            />
          </a>

          <nav className="relative z-10 flex items-center gap-6 text-sm font-medium">
            <a href="#about" className="hover:opacity-60">
              About
            </a>

            <a href="#work" className="hover:opacity-60">
              Works
            </a>

            <a href="#contact" className="hover:opacity-60">
              Contact
            </a>

            <button aria-label="Menu" className="flex flex-col gap-1">
              <span className="h-0.5 w-5 bg-foreground" />
              <span className="h-0.5 w-5 bg-foreground" />
            </button>
          </nav>
        </header>

        {/* Hero */}
        <section
          className={`${section} relative isolate mx-auto flex min-h-[88vh] max-w-350 flex-col justify-between overflow-hidden py-10`}
        >
          {/* Hero content */}
          <div className="relative z-10 mt-10">
            <p className="rise text-xl font-medium md:text-3xl">Hi, I am Lakshya.</p>

            <h1 className="rise mt-4 text-[clamp(3rem,11vw,10.5rem)] font-extrabold lowercase leading-[0.86] tracking-[-0.06em]">
              software developer
              <br />
              <span className="block h-[1.1em] overflow-hidden">
                <span key={role} className="rise block leading-none">
                  {ROLES[role]}
                </span>
              </span>
            </h1>
          </div>

          <div className="rise relative z-10 mt-12 grid gap-8 border-t border-border pt-8 text-sm leading-relaxed sm:grid-cols-2 lg:grid-cols-3">
            <p>
              Rajasthan-based multidisciplinary developer and CS graduate from Rajasthan University.
              Crafting visual stories and resilient web apps.
            </p>

            <p>
              Passionate about human-centered interfaces, performant APIs, and accessible digital
              experiences. Clean code is my craft.
            </p>

            <p className="flex flex-wrap items-center gap-x-2">
              Rajasthan, India •{" "}
              <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">
                {EMAIL}
              </a>{" "}
              •{" "}
              <span className="inline-flex items-center gap-2">
                <span className="pulse-dot h-2 w-2 rounded-full bg-pulse" />
                Open to Opportunities 2026
              </span>
            </p>
          </div>

          <a
            href="#work"
            className={`${mono} relative z-10 mx-auto mt-14 flex flex-col items-center gap-3 text-foreground`}
          >
            <span>explore my work</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground transition-transform hover:translate-y-1">
              ↓
            </span>
          </a>
        </section>
      </div>

      {/* Selected works filter header (vermillion red) */}
      <section
        id="work"
        className={`${section} scroll-mt-0 bg-vermillion py-20 text-paper md:py-28`}
      >
        <div className="mx-auto max-w-350">
          <p className="max-w-4xl text-2xl font-semibold leading-relaxed tracking-tight md:text-5xl">
            As a multidisciplinary developer, I build{" "}
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => toggle(cats, setCats, c)}
                className={chip(cats.includes(c))}
              >
                {c}
              </button>
            ))}{" "}
            with{" "}
            {TECHS.map((t) => (
              <button
                key={t}
                onClick={() => toggle(techs, setTechs, t)}
                className={chip(techs.includes(t))}
              >
                {t}
              </button>
            ))}{" "}
            for different types of projects
          </p>

          <h2 className="mt-16 text-[clamp(3.5rem,14vw,14rem)] font-extrabold lowercase leading-[0.85] tracking-[-0.065em]">
            selected works
            <sup
              key={filtered.length}
              className="rise ml-2 inline-block align-super text-[0.3em] tracking-normal"
            >
              {filtered.length}
            </sup>
          </h2>
        </div>
      </section>

      {/* Typographic works list (cream) */}
      <section className={`${section} bg-stone py-16 md:py-24`}>
        <ul className="mx-auto max-w-[1400px]">
          {filtered.map((p) => (
            <li key={p.n}>
              <button
                onClick={() => setOpen(p)}
                className="flex w-full flex-col items-center gap-4 border-b border-border py-10 text-center transition-opacity hover:opacity-70 md:py-14"
              >
                <div className="flex flex-wrap justify-center gap-2">
                  {p.badges.map((b) => (
                    <span
                      key={b}
                      className="rounded-full border border-foreground px-3 py-1 font-mono text-[11px] uppercase tracking-widest"
                    >
                      {b}
                    </span>
                  ))}
                </div>
                <span className="text-4xl font-extrabold tracking-[-0.04em] md:text-7xl">
                  {p.title}
                </span>
              </button>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="border-b border-border py-16 text-center text-muted-foreground">
              No works match this combination. Try clearing a filter.
            </li>
          )}
        </ul>

        <a href="#contact" className={`${mono} mt-14 block text-center text-foreground`}>
          Got a project? ↓
        </a>
      </section>

      {/* Black section: let's talk */}
      <section id="contact" className={`${section} bg-carbon py-24 text-paper md:py-36`}>
        <div className="mx-auto max-w-[1400px]">
          <h2 className="text-[clamp(4rem,16vw,15rem)] font-extrabold lowercase leading-[0.85] tracking-[-0.065em]">
            let's talk
          </h2>
          <p className="mt-8 max-w-xl text-lg opacity-70 md:text-2xl">
            I'm available for software engineering roles, in-house or remote
          </p>
          <button onClick={copyEmail} className={`${pillDark} mt-10`}>
            Get in touch
            <Copy className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Archives & Awards (light stone) */}
      <section className={`${section} bg-stone py-20`}>
        <div className="mx-auto max-w-[1400px]">
          <p className={mono}>Awards & Archives</p>
          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4 ">
            {CERTS.map(([n, title, org, tags, url, cta]) => (
              <div
                key={n}
                className="flex min-h-60 flex-col justify-between bg-stone p-6 hover:bg-[#b6b6b6]"
              >
                <span className={mono}>{n}</span>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {org} — {tags}
                  </p>
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest underline underline-offset-4 hover:opacity-60"
                    >
                      {cta}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="mt-4 inline-block font-mono text-[11px] uppercase tracking-widest">
                      {cta}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Red section: few words */}
      <section id="about" className={`${section} bg-vermillion py-24 text-paper md:py-32`}>
        <div className="mx-auto max-w-[1400px]">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-80">
            Few words ↓
          </p>

          <div className="mt-12 grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs uppercase tracking-widest opacity-80">
                about me
              </span>
              <ul className="mt-4 space-y-1">
                {ABOUT.map((a) => (
                  <li
                    key={a}
                    className="text-[clamp(2rem,4.6vw,4.2rem)] font-bold leading-[1.02] tracking-[-0.045em]"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 text-lg leading-relaxed opacity-95 md:text-xl lg:col-span-6">
              <p>
                My journey started in the Computer Science classrooms of Rajasthan University, where
                curiosity about how the web works turned into a habit of building things for it.
              </p>
              <p>
                Since then I've been creating for the internet — mastering the MERN stack, shipping
                full-stack apps, and sweating the details of interfaces people actually enjoy using.
              </p>
              <p>
                I love problem-solving: untangling an API, structuring a database, or turning a
                rough idea into clean, maintainable code. Every project is a chance to keep
                learning.
              </p>
            </div>
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-paper/30 pt-10">
            <p className="text-2xl font-semibold tracking-tight md:text-4xl">
              I'm available for freelance work, in-house or remote
            </p>
            <button onClick={copyEmail} className={`${pillDark} shrink-0`}>
              Get in touch
              <Copy className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Partners in crime / tech stack (cream) */}
      <section className={`${section} bg-stone py-20`}>
        <div className="mx-auto max-w-[1400px]">
          <p className={mono}>Partners in crime — tech stack & tools</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {STACK.map((s) => (
              <span
                key={s}
                className="rounded-full border border-foreground px-5 py-2 text-xl font-semibold tracking-tight md:text-2xl"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Dark watermark signature footer */}
      <footer
        className={`${section} relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-carbon pb-8 pt-24 text-paper`}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-script text-[clamp(8rem,32vw,30rem)] leading-none text-paper/10"
        >
          Lakshya
        </span>

        <div className="relative mx-auto flex max-w-[1400px] flex-col items-center gap-10 text-center">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xl font-bold tracking-tight md:text-3xl">
            <a
              href="https://github.com/Soniji3"
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-60"
            >
              github
            </a>{" "}
            .{" "}
            <a
              href="https://www.linkedin.com/in/lakshya-soni-619ba5245"
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-60"
            >
              linkedin
            </a>{" "}
            .{" "}
            <a href={RESUME} target="_blank" rel="noreferrer" className="hover:opacity-60">
              resume
            </a>
          </div>

          <button
            onClick={copyEmail}
            className="rounded-full border border-paper px-6 py-3 transition-colors hover:bg-paper hover:text-carbon"
          >
            {EMAIL}
          </button>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-60">
            © 2026 Lakshya Soni • Rajasthan, India
          </span>
        </div>
      </footer>

      {/* Floating filter island */}
      <aside
        aria-label="Active filter status"
        className="fixed inset-x-0 bottom-6 z-40 flex justify-center px-4 pointer-events-none"
      >
        <div className="pointer-events-auto flex max-w-full items-center gap-3 overflow-x-auto rounded-full bg-carbon/90 px-4 py-2.5 text-paper shadow-2xl backdrop-blur-md">
          <span className="whitespace-nowrap text-sm font-medium">
            <span key={filtered.length} className="rise inline-block tabular-nums">
              {filtered.length}
            </span>{" "}
            selected work{filtered.length === 1 ? "" : "s"}
          </span>

          {active.map((a) => (
            <button
              key={a}
              onClick={() =>
                cats.includes(a) ? toggle(cats, setCats, a) : toggle(techs, setTechs, a)
              }
              className="rise inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-vermillion px-3 py-1 text-xs font-semibold text-paper hover:opacity-85"
            >
              {a}
              <X className="h-3 w-3" />
            </button>
          ))}

          {active.length > 0 ? (
            <button
              onClick={() => {
                setCats([]);
                setTechs([]);
              }}
              className="whitespace-nowrap rounded-full bg-paper px-3 py-1.5 text-xs font-medium text-carbon"
            >
              Clear
            </button>
          ) : (
            <a
              href="#work"
              className="whitespace-nowrap rounded-full bg-paper/15 px-3 py-1.5 text-xs"
            >
              Filter
            </a>
          )}
        </div>
      </aside>

      {/* Case-study drawer */}
      <Sheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <SheetContent
          side="right"
          className="w-full overflow-y-auto bg-stone p-8 sm:max-w-xl md:p-12"
        >
          {open && (
            <>
              <SheetHeader className="text-left">
                <span className={mono}>Project {open.n}</span>
                <SheetTitle className="text-4xl font-bold tracking-[-0.04em]">
                  {open.title}
                </SheetTitle>
                <SheetDescription className="text-base text-foreground/80">
                  {open.desc}
                </SheetDescription>
              </SheetHeader>

              <div className="mt-8 space-y-6 text-sm">
                <div className="flex flex-wrap gap-2">
                  {open.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-muted px-2.5 py-1 font-mono text-[11px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={open.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-xl border border-border"
                  aria-label="Open MyTooly live preview"
                >
                  <div className="aspect-video w-full overflow-hidden bg-white">
                    <iframe
                      src={open.repo}
                      title="MyTooly live preview"
                      className="h-full w-full border-0 pointer-events-none"
                      loading="lazy"
                    />
                  </div>

                  <span className="flex items-center justify-between bg-carbon px-4 py-3 font-mono text-[11px] uppercase tracking-widest text-paper">
                    Live Preview
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>

                <a href={open.repo} target="_blank" rel="noopener noreferrer">
                  View GitHub Repository
                </a>

                {(
                  [
                    ["Architectural highlights", open.highlights],
                    ["Key features", open.features],
                  ] as const
                ).map(([h, items]) => (
                  <div key={h}>
                    <p className={mono}>{h}</p>
                    <ul className="mt-2">
                      {items.map((i) => (
                        <li key={i} className="border-b border-border py-2">
                          {i}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div>
                  <p className={mono}>Code snippet</p>
                  <pre className="mt-2 overflow-x-auto rounded-lg bg-carbon p-4 font-mono text-xs text-paper">
                    {open.code}
                  </pre>
                </div>

                <a
                  href={open.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-vermillion px-5 py-3 text-paper"
                >
                  View GitHub repo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </main>
  );
}
