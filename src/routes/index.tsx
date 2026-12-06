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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Lakshya Soni — Full-Stack & Frontend Developer",
      },
      {
        name: "description",
        content:
          "Selected works, skills and credentials of Lakshya Soni, a Rajasthan-based software developer and CS graduate.",
      },

      // Open Graph metadata (WhatsApp, Facebook, LinkedIn)
      {
        property: "og:title",
        content: "Lakshya Soni — Full-Stack & Frontend Developer",
      },
      {
        property: "og:description",
        content:
          "Explore the portfolio, projects, skills and experience of Lakshya Soni, a software developer from Rajasthan.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: "https://lakshya-portfolio-gamma.vercel.app/",
      },
      {
        property: "og:image",
        content: "https://lakshya-portfolio-gamma.vercel.app/Previewe.png",
      },
      {
        property: "og:image:secure_url",
        content: "https://lakshya-portfolio-gamma.vercel.app/Previewe.png",
      },
      {
        property: "og:image:type",
        content: "image/png",
      },
      {
        property: "og:image:width",
        content: "1200",
      },
      {
        property: "og:image:height",
        content: "630",
      },
      {
        property: "og:image:alt",
        content: "Lakshya Soni portfolio preview",
      },

      // Twitter / X metadata
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: "Lakshya Soni — Full-Stack & Frontend Developer",
      },
      {
        name: "twitter:description",
        content: "Explore the portfolio, projects, skills and experience of Lakshya Soni.",
      },
      {
        name: "twitter:image",
        content: "https://lakshya-portfolio-gamma.vercel.app/Previewe.png",
      },
    ],
  }),

  component: Index,
});

const EMAIL = "sonilakshya0177@gmail.com";
const RESUME =
  "https://drive.google.com/file/d/1XEuYLsGWyVv3PA48CB0ezyyCUPxIwAol/view?usp=drive_link";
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
    repo: "https://github.com/Soniji3/Catering-Site.git",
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
    title: "Responsive Calculator",
    desc: "Precision calculator web app with intuitive responsive interface, keyboard event bindings, and clean micro-interactions.",
    tech: ["JavaScript (ES6+)", "HTML5", "Modern CSS"],
    badges: ["JavaScript", "Frontend", "HTML/CSS"],
    repo: "https://github.com/Soniji3/calculator.git",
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
    repo: "https://github.com/Soniji3/Git_Commit.git",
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

      <header
        className={`${section} mx-auto flex max-w-[1400px] items-center justify-between py-6`}
      >
        <span className="text-sm font-bold tracking-tight">lakshya.</span>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <a href="#about" className="hover:opacity-60">
            About
          </a>
          <a href="#work" className="hover:opacity-60">
            Works
          </a>
          <a href="#contact" className="hover:opacity-60">
            Contact
          </a>
          <a href="#about" aria-label="Menu" className="flex flex-col gap-1">
            <span className="h-0.5 w-5 bg-foreground" />
            <span className="h-0.5 w-5 bg-foreground" />
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        className={`${section} mx-auto flex min-h-[88vh] max-w-[1400px] flex-col justify-between py-10`}
      >
        <div className="mt-10">
          <p className="rise text-xl font-medium md:text-3xl">Hi, I am Lakshya.</p>
          <h1 className="rise mt-4 text-[clamp(3rem,11vw,10.5rem)] font-extrabold lowercase leading-[0.86] tracking-[-0.06em]">
            software developer
            <span className="block h-[1.1em] overflow-hidden">
              <span key={role} className="rise block leading-none">
                {ROLES[role]}
              </span>
            </span>
          </h1>
        </div>
        <div className="mt-16 grid gap-8 text-base leading-snug md:grid-cols-3 md:text-lg">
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
          className={`${mono} mx-auto mt-14 flex flex-col items-center gap-3 text-foreground`}
        >
          Explore my work
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground transition-transform hover:translate-y-1">
            ↓
          </span>
        </a>
      </section>

      {/* Red: selected works */}
      <section
        id="work"
        className={`${section} scroll-mt-0 bg-vermillion py-20 text-paper md:py-28`}
      >
        <div className="mx-auto max-w-[1400px]">
          <p className="max-w-5xl text-[clamp(1.4rem,3.4vw,3rem)] font-medium leading-[1.4] tracking-[-0.03em]">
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
          <h2 className="mt-20 text-[clamp(3.5rem,14vw,13rem)] font-extrabold lowercase leading-[0.85] tracking-[-0.065em]">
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

      {/* Works list */}
      <section className={`${section} py-10`}>
        <ul className="mx-auto max-w-[1400px]">
          {filtered.map((p) => (
            <li key={p.n} className="rise">
              <button
                onClick={() => setOpen(p)}
                className="flex w-full flex-col items-center gap-4 border-b border-border py-10 text-center transition-all hover:opacity-75 md:py-14"
              >
                <span className="text-4xl font-bold tracking-tight md:text-7xl">{p.title}</span>
                <span className="flex flex-wrap justify-center gap-2">
                  {p.badges.map((b) => (
                    <span
                      key={b}
                      className="rounded-full border border-foreground px-3 py-1 font-mono text-[11px] uppercase tracking-wider"
                    >
                      {b}
                    </span>
                  ))}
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

      {/* Black: let's talk */}
      <section id="contact" className={`${section} bg-carbon py-24 text-paper md:py-36`}>
        <div className="mx-auto flex max-w-[1400px] flex-col items-center text-center">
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

      {/* Archives */}
      <section className={`${section} bg-stone py-20`}>
        <div className="mx-auto max-w-[1400px]">
          <span className={mono}>Awards & Archives</span>
          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4 ">
            {CERTS.map(([n, name, org, tags, url, cta]) => (
              <div
                key={n}
                className="flex min-h-60 flex-col justify-between bg-stone p-6 hover:bg-[#b6b6b6]"
              >
                <span className="font-mono text-xs">{n}</span>
                <div>
                  <h3 className="text-2xl font-bold leading-tight tracking-[-0.03em]">{name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {org} — {tags}
                  </p>
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest underline underline-offset-4"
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

      {/* Red: few words */}
      <section id="about" className={`${section} bg-vermillion py-20 text-paper md:py-28`}>
        <div className="mx-auto max-w-[1400px]">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Few words ↓</span>
          <div className="mt-12 grid gap-14 md:grid-cols-2">
            <div>
              <span className="font-mono text-xs opacity-80">about me</span>
              <ul className="mt-4">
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
            <div className="space-y-6 text-lg leading-relaxed md:pt-8 md:text-xl">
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
          <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-paper/40 pt-8 md:flex-row md:items-center">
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

      {/* Stack */}
      <section className={`${section} py-20`}>
        <div className="mx-auto max-w-[1400px] text-center">
          <span className={mono}>Partners in crime — tech stack & tools</span>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {STACK.map((s) => (
              <span
                key={s}
                className="rounded-full border border-foreground px-5 py-2 text-xl font-semibold tracking-tight md:text-3xl"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`${section} relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-carbon pb-8 pt-24 text-paper`}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-script text-[clamp(8rem,30vw,28rem)] leading-none opacity-10"
        >
          Lakshya
        </span>
        <div className="relative mx-auto flex max-w-[1400px] flex-col items-center gap-8 text-center">
          <div className="text-[clamp(2rem,6vw,5rem)] font-extrabold lowercase tracking-[-0.05em]">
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

      {/* Filter island */}
      <div className="fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
        <div className="flex max-w-full items-center gap-2 overflow-x-auto rounded-full bg-carbon py-2 pl-5 pr-2 text-paper shadow-2xl ring-1 ring-paper/10 transition-all duration-500">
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
              className="rise inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-vermillion px-3 py-1 text-xs transition-transform active:scale-90"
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
      </div>

      <Sheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
          {open && (
            <>
              <SheetHeader>
                <span className={mono}>Case study {open.n}</span>
                <SheetTitle className="text-4xl font-bold tracking-[-0.04em]">
                  {open.title}
                </SheetTitle>
                <SheetDescription>{open.desc}</SheetDescription>
              </SheetHeader>
              <div className="space-y-8 px-4 pb-8">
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
                {(
                  [
                    ["Architectural highlights", open.highlights],
                    ["Key features", open.features],
                  ] as const
                ).map(([h, items]) => (
                  <div key={h}>
                    <span className={mono}>{h}</span>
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
                  <span className={mono}>Code overview</span>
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
