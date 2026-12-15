import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Database,
  Download,
  FileCheck2,
  FilePlus2,
  FileText,
  Fingerprint,
  FolderOpen,
  History,
  Link2,
  Menu,
  Network,
  Search,
  ShieldCheck,
  Upload,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { toast } from "sonner";

import {
  SAMPLE_CASES,
  SAMPLE_CUSTODY,
  SAMPLE_EVIDENCE,
  buildReport,
  findLinks,
  integrity,
  parseCases,
  parseCustody,
  registerEvidence,
  search,
  timeline,
  type Custody,
  type Evidence,
} from "../lib/forensics";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cybercrime Scene Simulator — Digital Forensics Workspace" },
      {
        name: "description",
        content:
          "A professional digital forensics workspace for registering fictional evidence, tracking custody, analysing links, and reconstructing incident timelines.",
      },
      { property: "og:title", content: "Cybercrime Scene Simulator — Digital Forensics Workspace" },
      {
        property: "og:description",
        content:
          "Reconstruct fictional cybercrime cases through evidence, custody, link, and timeline analysis.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const MENU: { title: string; short: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Create / Load Case",
    short: "Case overview",
    description: "Open a case file and establish the investigation workspace.",
    icon: FolderOpen,
  },
  {
    title: "Register Evidence",
    short: "Evidence register",
    description: "Import, validate, and organise digital evidence records.",
    icon: FilePlus2,
  },
  {
    title: "Integrity Check",
    short: "Integrity check",
    description: "Compare every record with its original simulated checksum.",
    icon: Fingerprint,
  },
  {
    title: "Chain of Custody",
    short: "Chain of custody",
    description: "Document each transfer and action across the evidence lifecycle.",
    icon: History,
  },
  {
    title: "Search & Examine",
    short: "Search & examine",
    description: "Find records quickly and inspect their complete forensic profile.",
    icon: Search,
  },
  {
    title: "Link Analysis",
    short: "Link analysis",
    description: "Surface shared accounts, devices, and time-based relationships.",
    icon: Network,
  },
  {
    title: "Incident Timeline",
    short: "Incident timeline",
    description: "Reconstruct the incident as a chronological sequence of events.",
    icon: Clock3,
  },
  {
    title: "Generate Report",
    short: "Case report",
    description: "Compile the complete investigation into a portable case report.",
    icon: FileText,
  },
];

const panel = "rounded-xl border border-border/80 bg-card shadow-panel";
const input =
  "w-full rounded-lg border border-input bg-background/70 px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/60 focus:ring-2 focus:ring-primary/15";
const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-0";
const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-secondary/60 px-4 py-2.5 text-sm font-medium text-secondary-foreground transition hover:border-primary/40 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const TEAM = [
  { name: "Saba Hameed", registration: "2603579" },
  { name: "Arooba Gul", registration: "2603627" },
  { name: "Maryam Sagheer", registration: "2603654" },
];

function StartScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background font-sans text-foreground">
      <div className="app-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[460px] w-[880px] -translate-x-1/2 rounded-full bg-primary/12 blur-[130px]" />
      <div className="scanline pointer-events-none absolute inset-x-0 top-0 h-px bg-primary/35" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8 lg:px-10">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-glow">
              <ShieldCheck className="h-5 w-5" strokeWidth={2.2} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-tight">Cybercrime Scene Simulator</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
                Digital Forensics Workspace
              </p>
            </div>
          </div>
          <span className="hidden rounded-full border border-border bg-card/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:inline-flex">
            CS-111 · Fall 2026
          </span>
        </header>

        <main className="flex flex-1 flex-col justify-center gap-12 py-14 lg:flex-row lg:items-center lg:gap-16">
          <div className="max-w-xl">
            <p className="start-fade inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.07] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              <Fingerprint className="h-3 w-3" />
              Air University Islamabad · Cyber Security
            </p>
            <h1
              className="start-fade mt-6 text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl"
              style={{ animationDelay: "90ms" }}
            >
              Cybercrime Scene
              <span className="block text-primary">Simulator</span>
            </h1>
            <p
              className="start-fade mt-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground"
              style={{ animationDelay: "150ms" }}
            >
              Digital Forensics Case Reconstruction
            </p>
            <p
              className="start-fade mt-6 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base"
              style={{ animationDelay: "210ms" }}
            >
              Register fictional digital evidence, verify its integrity, follow every custody
              action, and rebuild the incident timeline — all inside one clean forensic workspace.
            </p>
            <div
              className="start-fade mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "280ms" }}
            >
              <button onClick={onEnter} className={primaryButton}>
                Enter Workspace
                <ArrowRight className="h-4 w-4" />
              </button>
              <a href="#team" className={secondaryButton}>
                Meet the team
              </a>
            </div>
          </div>

          <div className="start-fade w-full max-w-md" style={{ animationDelay: "340ms" }}>
            <div className={`${panel} overflow-hidden`}>
              <div className="flex items-center gap-2 border-b border-border/70 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-chart-5/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
                <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  case_console
                </span>
              </div>
              <div className="space-y-2 px-4 py-4 font-mono text-[11px] leading-5">
                <p className="text-muted-foreground">$ load case CASE-014</p>
                <p className="text-primary">✓ case opened · Possible Unauthorised Data Access</p>
                <p className="text-muted-foreground">$ register evidence.csv</p>
                <p className="text-primary">✓ 5 records validated · EV001 – EV005</p>
                <p className="text-muted-foreground">$ verify integrity</p>
                <p className="text-primary">✓ checksums matched</p>
                <p className="text-muted-foreground">
                  $ build timeline
                  <span className="cursor-blink ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-primary" />
                </p>
              </div>
            </div>
          </div>
        </main>

        <section
          className="start-fade border-t border-border/70 pt-8"
          style={{ animationDelay: "420ms" }}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Eight forensic modules
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {MENU.map(({ title, short, icon: Icon }) => (
              <span
                key={title}
                className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card/70 px-3 py-2 text-xs text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
              >
                <Icon className="h-3.5 w-3.5 text-primary" />
                {short}
              </span>
            ))}
          </div>
        </section>

        <section id="team" className="start-fade mt-10" style={{ animationDelay: "480ms" }}>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Project team
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {TEAM.map((member) => (
              <div
                key={member.registration}
                className="rounded-xl border border-border/80 bg-card p-4 shadow-panel transition hover:border-primary/40"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <UserRound className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{member.name}</p>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      Reg. {member.registration}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          <span>CS-111 Programming Fundamentals · Fall 2026</span>
          <span>Air University Islamabad</span>
        </footer>
      </div>
    </div>
  );
}

function Index() {
  const [started, setStarted] = useState(false);
  const [tab, setTab] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [casesText, setCasesText] = useState(SAMPLE_CASES);
  const [evText, setEvText] = useState(SAMPLE_EVIDENCE);
  const [evidence, setEvidence] = useState<Evidence[]>(
    () => registerEvidence(SAMPLE_EVIDENCE).records,
  );
  const [errors, setErrors] = useState<string[]>([]);
  const [custody, setCustody] = useState<Custody[]>(() => parseCustody(SAMPLE_CUSTODY));
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("EV001");
  const [form, setForm] = useState({
    evId: "EV001",
    time: "19:00:00",
    handler: "Investigator_C",
    action: "Transferred to lab",
  });
  const searchRef = useRef<HTMLInputElement>(null);

  const cases = useMemo(() => parseCases(casesText), [casesText]);
  const activeCase = cases[0];
  const report = useMemo(
    () => buildReport(activeCase, evidence, custody),
    [activeCase, evidence, custody],
  );
  const links = useMemo(() => findLinks(evidence), [evidence]);
  const verified = evidence.filter((item) => integrity(item).ok).length;
  const current = MENU[tab]!;
  const selectedEvidence = evidence.find((item) => item.id === selectedId) ?? evidence[0];
  const searchResults = search(evidence, query);

  const openTab = (index: number, focusSearch = false) => {
    setTab(index);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (focusSearch) window.setTimeout(() => searchRef.current?.focus(), 80);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
      const target = event.target as HTMLElement | null;
      if (
        event.key === "/" &&
        !target?.closest("input, textarea, select, [contenteditable='true']")
      ) {
        event.preventDefault();
        setTab(4);
        setMobileOpen(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.setTimeout(() => searchRef.current?.focus(), 80);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const register = () => {
    const result = registerEvidence(evText);
    setEvidence(result.records);
    setErrors(result.errors);
    if (result.records.length) {
      setSelectedId(result.records[0]!.id);
      setForm((previous) => ({ ...previous, evId: result.records[0]!.id }));
    }
    if (result.errors.length) {
      toast.warning(
        `${result.errors.length} record${result.errors.length === 1 ? "" : "s"} need attention`,
        {
          description: `${result.records.length} valid evidence records were registered.`,
        },
      );
    } else {
      toast.success("Evidence register updated", {
        description: `${result.records.length} records passed validation.`,
      });
    }
  };

  const addCustody = () => {
    if (
      !evidence.some((item) => item.id === form.evId) ||
      !/^\d\d:\d\d:\d\d$/.test(form.time) ||
      !form.handler ||
      !form.action
    ) {
      toast.error("Complete every field using HH:MM:SS time format");
      return;
    }
    setCustody([...custody, { id: `CO${String(custody.length + 1).padStart(3, "0")}`, ...form }]);
    toast.success("Custody action recorded", {
      description: `${form.evId} · ${form.time} · ${form.handler}`,
    });
  };

  const tamper = (id: string) => {
    setEvidence(
      evidence.map((item) => (item.id === id ? { ...item, desc: `${item.desc} [edited]` } : item)),
    );
    toast.warning(`${id} was modified`, {
      description: "The integrity check now flags this record.",
    });
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([report], { type: "text/plain" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${activeCase?.id ?? "case"}_report.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
    toast.success("Case report downloaded");
  };

  const resetSample = () => {
    setCasesText(SAMPLE_CASES);
    setEvText(SAMPLE_EVIDENCE);
    setEvidence(registerEvidence(SAMPLE_EVIDENCE).records);
    setCustody(parseCustody(SAMPLE_CUSTODY));
    setErrors([]);
    setSelectedId("EV001");
    setQuery("");
    setForm({
      evId: "EV001",
      time: "19:00:00",
      handler: "Investigator_C",
      action: "Transferred to lab",
    });
    toast.success("Sample investigation restored");
  };

  if (!started) {
    return <StartScreen onEnter={() => setStarted(true)} />;
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[276px] flex-col border-r border-border/80 bg-card/95 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[76px] items-center gap-3 border-b border-border/70 px-5">
          <div className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-glow">
            <ShieldCheck className="h-5 w-5" strokeWidth={2.2} />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-primary" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-tight">Cybercrime Scene</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
              Simulator / 2.0
            </p>
          </div>
          <button
            className="ml-auto rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-5">
          <button
            onClick={() => openTab(0)}
            className="group mb-6 w-full rounded-xl border border-primary/20 bg-primary/[0.06] p-3.5 text-left transition hover:border-primary/40 hover:bg-primary/10"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Active case
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-primary transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <p className="font-mono text-sm font-semibold text-primary">
              {activeCase?.id ?? "NO-CASE"}
            </p>
            <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
              {activeCase?.title ?? "Load a case to begin"}
            </p>
            <div className="mt-3 flex items-center gap-2 text-[11px] font-medium text-foreground/80">
              <span className="status-pulse h-1.5 w-1.5 rounded-full bg-primary" />
              {activeCase?.status ?? "UNASSIGNED"}
            </div>
          </button>

          <p className="mb-2 px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Investigation tools
          </p>
          <nav className="space-y-1" aria-label="Investigation tools">
            {MENU.map((item, index) => {
              const Icon = item.icon;
              const active = tab === index;
              return (
                <button
                  key={item.title}
                  onClick={() => openTab(index)}
                  aria-current={active ? "page" : undefined}
                  className={`group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition-all duration-200 ${
                    active
                      ? "bg-primary/10 font-semibold text-primary"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                  }`}
                >
                  {active && (
                    <span className="absolute -left-3 h-5 w-0.5 rounded-full bg-primary shadow-glow" />
                  )}
                  <Icon
                    className={`h-[17px] w-[17px] shrink-0 ${active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`}
                  />
                  <span className="flex-1">{item.short}</span>
                  <span
                    className={`font-mono text-[10px] ${active ? "text-primary/80" : "text-muted-foreground/80"}`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-border/70 p-4">
          <div className="flex items-center gap-3 rounded-lg px-2 py-1">
            <div className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-secondary text-xs font-bold text-secondary-foreground">
              AU
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">Air University</p>
              <p className="text-[11px] text-muted-foreground">CS-111 · Academic lab</p>
            </div>
            <span className="h-2 w-2 rounded-full bg-primary" title="System online" />
          </div>
        </div>
      </aside>

      <div className="lg:pl-[276px]">
        <header className="sticky top-0 z-30 flex h-[76px] items-center border-b border-border/70 bg-background/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <button
            className="mr-3 rounded-lg border border-border p-2 text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden items-center gap-2 text-sm sm:flex">
            <span className="text-muted-foreground">Investigations</span>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
            <span className="font-medium">{activeCase?.id ?? "No case"}</span>
          </div>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => openTab(4, true)}
              className="hidden h-9 items-center gap-2 rounded-lg border border-border bg-card/70 px-3 text-xs text-muted-foreground transition hover:border-primary/40 hover:text-foreground md:flex"
            >
              <Search className="h-3.5 w-3.5" />
              Search evidence
              <span className="ml-4 rounded border border-border px-1.5 py-0.5 font-mono text-[9px]">
                /
              </span>
            </button>
            <div className="hidden h-6 w-px bg-border sm:block" />
            <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1.5 text-[11px] font-medium text-primary">
              <span className="status-pulse h-1.5 w-1.5 rounded-full bg-primary" />
              Workspace active
            </div>
          </div>
        </header>

        <main className="app-grid min-h-[calc(100vh-76px)] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                  <Activity className="h-3.5 w-3.5" />
                  Investigation workspace
                </div>
                <h1 className="text-2xl font-bold tracking-[-0.03em] sm:text-[30px]">
                  {current.title}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                  {current.description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button className={secondaryButton} onClick={resetSample}>
                  <Database className="h-4 w-4" />
                  Reset sample
                </button>
                <button className={primaryButton} onClick={download}>
                  <Download className="h-4 w-4" />
                  Export report
                </button>
              </div>
            </div>

            <section
              className="mb-7 grid grid-cols-2 gap-3 xl:grid-cols-4"
              aria-label="Case summary"
            >
              <MetricCard
                icon={Database}
                label="Evidence items"
                value={evidence.length}
                detail="Registered records"
                onClick={() => openTab(1)}
              />
              <MetricCard
                icon={ShieldCheck}
                label="Integrity verified"
                value={`${verified}/${evidence.length}`}
                detail={
                  verified === evidence.length
                    ? "All checks passing"
                    : `${evidence.length - verified} flagged for review`
                }
                onClick={() => openTab(2)}
                alert={verified !== evidence.length}
              />
              <MetricCard
                icon={History}
                label="Custody events"
                value={custody.length}
                detail="Documented actions"
                onClick={() => openTab(3)}
              />
              <MetricCard
                icon={Link2}
                label="Connections"
                value={links.length}
                detail="Potential relationships"
                onClick={() => openTab(5)}
              />
            </section>

            <div key={tab} className="workspace-enter">
              {tab === 0 && (
                <div className="space-y-5">
                  <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
                    <Panel
                      icon={FolderOpen}
                      title="Case source"
                      description="Paste case records below or import a pipe-delimited text file."
                      action={
                        <span className="rounded-md border border-border bg-background/60 px-2 py-1 font-mono text-[10px] text-muted-foreground">
                          cases.txt
                        </span>
                      }
                    >
                      <FieldLabel label="Case records" hint="ID | Title | Status | Date" />
                      <textarea
                        className={`${input} mt-2 h-36 resize-y font-mono text-xs leading-6`}
                        value={casesText}
                        onChange={(event) => setCasesText(event.target.value)}
                        aria-label="Case records"
                      />
                      <div className="mt-4 flex items-center justify-between gap-3">
                        <FileUpload accept=".txt" onChange={loadFile(setCasesText)} />
                        <span className="text-xs text-muted-foreground">
                          {cases.length} case{cases.length === 1 ? "" : "s"} detected
                        </span>
                      </div>
                    </Panel>

                    <Panel
                      icon={FileCheck2}
                      title="Active case file"
                      description="The currently loaded investigation profile."
                    >
                      {activeCase ? (
                        <div className="flex h-full flex-col">
                          <div className="rounded-xl border border-primary/20 bg-primary/[0.055] p-5">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <p className="font-mono text-xs font-semibold tracking-wide text-primary">
                                  {activeCase.id}
                                </p>
                                <h2 className="mt-2 text-xl font-bold leading-7 tracking-tight">
                                  {activeCase.title}
                                </h2>
                              </div>
                              <span className="shrink-0 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-primary">
                                {activeCase.status}
                              </span>
                            </div>
                            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-primary/15 pt-4">
                              <InfoItem
                                icon={CalendarDays}
                                label="Date opened"
                                value={activeCase.date}
                              />
                              <InfoItem
                                icon={UserRound}
                                label="Lead investigator"
                                value="Investigator_A"
                              />
                            </div>
                          </div>
                          <div className="mt-4 flex items-center gap-3 rounded-lg border border-border/70 bg-background/40 px-4 py-3">
                            <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
                            <p className="text-xs leading-5 text-muted-foreground">
                              Fictional training data only. No live systems or real personal records
                              are connected.
                            </p>
                          </div>
                        </div>
                      ) : (
                        <EmptyState
                          icon={FolderOpen}
                          title="No case loaded"
                          detail="Add a valid case record to activate the workspace."
                        />
                      )}
                    </Panel>
                  </div>

                  <Panel
                    icon={Activity}
                    title="Investigation workflow"
                    description="Move through each stage to build a complete reconstruction."
                  >
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                      {[
                        {
                          step: "01",
                          title: "Register",
                          detail: "Import and validate evidence",
                          tab: 1,
                          icon: FilePlus2,
                        },
                        {
                          step: "02",
                          title: "Verify",
                          detail: "Check record integrity",
                          tab: 2,
                          icon: Fingerprint,
                        },
                        {
                          step: "03",
                          title: "Connect",
                          detail: "Analyse linked activity",
                          tab: 5,
                          icon: Network,
                        },
                        {
                          step: "04",
                          title: "Report",
                          detail: "Export the complete case",
                          tab: 7,
                          icon: FileText,
                        },
                      ].map((item) => (
                        <button
                          key={item.step}
                          onClick={() => openTab(item.tab)}
                          className="group flex items-center gap-4 rounded-xl border border-border/70 bg-background/35 p-4 text-left transition hover:-translate-y-0.5 hover:border-primary/35 hover:bg-primary/[0.04]"
                        >
                          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition group-hover:border-primary/30 group-hover:text-primary">
                            <item.icon className="h-5 w-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-mono text-[9px] tracking-widest text-primary">
                              STEP {item.step}
                            </p>
                            <p className="mt-0.5 text-sm font-semibold">{item.title}</p>
                            <p className="mt-0.5 truncate text-xs text-muted-foreground">
                              {item.detail}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" />
                        </button>
                      ))}
                    </div>
                  </Panel>
                </div>
              )}

              {tab === 1 && (
                <div className="space-y-5">
                  <Panel
                    icon={FilePlus2}
                    title="Evidence import"
                    description="Each row requires an ID, time, type, account, device, and description."
                    action={
                      <span className="rounded-md border border-border bg-background/60 px-2 py-1 font-mono text-[10px] text-muted-foreground">
                        evidence.csv
                      </span>
                    }
                  >
                    <FieldLabel label="Evidence records" hint="Leave ID blank to auto-assign" />
                    <textarea
                      className={`${input} mt-2 h-48 resize-y font-mono text-xs leading-6`}
                      value={evText}
                      onChange={(event) => setEvText(event.target.value)}
                      aria-label="Evidence records"
                      spellCheck={false}
                    />
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button className={primaryButton} onClick={register}>
                        <Check className="h-4 w-4" />
                        Validate & register
                      </button>
                      <FileUpload accept=".csv,.txt" onChange={loadFile(setEvText)} />
                      <span className="ml-auto text-xs text-muted-foreground">
                        Times use 24-hour HH:MM:SS format
                      </span>
                    </div>
                  </Panel>

                  {errors.length > 0 && (
                    <div className="rounded-xl border border-destructive/40 bg-destructive/[0.07] p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-destructive">
                        <AlertTriangle className="h-4 w-4" />
                        Validation requires attention
                      </div>
                      {errors.map((error) => (
                        <p key={error} className="mt-1 font-mono text-xs text-destructive/90">
                          ✗ {error}
                        </p>
                      ))}
                    </div>
                  )}

                  <Panel
                    icon={Database}
                    title="Registered evidence"
                    description={`${evidence.length} validated records in the active case.`}
                  >
                    <DataTable
                      head={[
                        "Evidence ID",
                        "Time",
                        "Type",
                        "Account",
                        "Device",
                        "Description",
                        "Status",
                      ]}
                      rows={evidence.map((item) => [
                        <span className="font-mono font-semibold text-primary">{item.id}</span>,
                        <span className="font-mono text-xs">{item.time}</span>,
                        <TypeBadge value={item.type} />,
                        item.account,
                        <span className="font-mono text-xs">{item.device}</span>,
                        <span className="block min-w-48 max-w-md">{item.desc}</span>,
                        <IntegrityBadge ok={integrity(item).ok} />,
                      ])}
                    />
                  </Panel>
                </div>
              )}

              {tab === 2 && (
                <div className="space-y-5">
                  <div className={`${panel} overflow-hidden`}>
                    <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
                      <div
                        className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl ${verified === evidence.length ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}
                      >
                        {verified === evidence.length ? (
                          <ShieldCheck className="h-7 w-7" />
                        ) : (
                          <AlertTriangle className="h-7 w-7" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-lg font-bold">
                          {verified === evidence.length
                            ? "All evidence intact"
                            : "Integrity exceptions detected"}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {verified} of {evidence.length} records match their baseline checksum.
                        </p>
                        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${verified === evidence.length ? "bg-primary" : "bg-destructive"}`}
                            style={{
                              width: `${evidence.length ? (verified / evidence.length) * 100 : 0}%`,
                            }}
                          />
                        </div>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="font-mono text-3xl font-bold text-primary">
                          {evidence.length ? Math.round((verified / evidence.length) * 100) : 0}%
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">Verification rate</p>
                      </div>
                    </div>
                  </div>

                  <Panel
                    icon={Fingerprint}
                    title="Integrity register"
                    description="Use “Simulate edit” to demonstrate how a modified record is detected."
                  >
                    <DataTable
                      head={[
                        "Evidence ID",
                        "Record type",
                        "Result",
                        "Checksum note",
                        "Demonstration",
                      ]}
                      rows={evidence.map((item) => {
                        const result = integrity(item);
                        return [
                          <span className="font-mono font-semibold text-primary">{item.id}</span>,
                          <TypeBadge value={item.type} />,
                          <IntegrityBadge ok={result.ok} />,
                          <span className="font-mono text-xs text-muted-foreground">
                            {result.note}
                          </span>,
                          <button
                            className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs text-muted-foreground transition hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => tamper(item.id)}
                          >
                            <AlertTriangle className="h-3 w-3" />
                            Simulate edit
                          </button>,
                        ];
                      })}
                    />
                    <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-muted-foreground">
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      This learning simulator uses a simple checksum, not cryptographic
                      verification.
                    </p>
                  </Panel>
                </div>
              )}

              {tab === 3 && (
                <div className="space-y-5">
                  <Panel
                    icon={History}
                    title="Record custody action"
                    description="Add a time-stamped event to an evidence item’s handling history."
                  >
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[0.8fr_0.8fr_1.2fr_1.6fr_auto] xl:items-end">
                      <label className="block">
                        <FieldLabel label="Evidence ID" />
                        <select
                          className={`${input} mt-2`}
                          value={form.evId}
                          onChange={(event) => setForm({ ...form, evId: event.target.value })}
                        >
                          {evidence.map((item) => (
                            <option key={item.id}>{item.id}</option>
                          ))}
                        </select>
                      </label>
                      <label className="block">
                        <FieldLabel label="Time" />
                        <input
                          className={`${input} mt-2 font-mono`}
                          value={form.time}
                          onChange={(event) => setForm({ ...form, time: event.target.value })}
                          aria-label="Custody time"
                        />
                      </label>
                      <label className="block">
                        <FieldLabel label="Handler" />
                        <input
                          className={`${input} mt-2`}
                          value={form.handler}
                          onChange={(event) => setForm({ ...form, handler: event.target.value })}
                          aria-label="Custody handler"
                        />
                      </label>
                      <label className="block">
                        <FieldLabel label="Action" />
                        <input
                          className={`${input} mt-2`}
                          value={form.action}
                          onChange={(event) => setForm({ ...form, action: event.target.value })}
                          aria-label="Custody action"
                        />
                      </label>
                      <button className={primaryButton} onClick={addCustody}>
                        <History className="h-4 w-4" />
                        Record action
                      </button>
                    </div>
                  </Panel>

                  <div className="grid gap-4 xl:grid-cols-2">
                    {evidence.map((item) => {
                      const history = custody.filter((entry) => entry.evId === item.id);
                      return (
                        <div key={item.id} className={`${panel} p-5`}>
                          <div className="flex items-start justify-between gap-3 border-b border-border/70 pb-4">
                            <div className="flex min-w-0 items-center gap-3">
                              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 font-mono text-[10px] font-bold text-primary">
                                {item.id.replace("EV", "")}
                              </div>
                              <div className="min-w-0">
                                <p className="font-mono text-sm font-semibold text-primary">
                                  {item.id}
                                </p>
                                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                                  {item.desc}
                                </p>
                              </div>
                            </div>
                            <span className="shrink-0 rounded-full bg-muted px-2 py-1 text-[10px] text-muted-foreground">
                              {history.length} event{history.length === 1 ? "" : "s"}
                            </span>
                          </div>
                          {history.length ? (
                            <div className="mt-4 space-y-0">
                              {history.map((entry, index) => (
                                <div key={entry.id} className="relative flex gap-3 pb-5 last:pb-0">
                                  {index < history.length - 1 && (
                                    <span className="absolute left-[5px] top-4 h-full w-px bg-border" />
                                  )}
                                  <span className="relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full border-[3px] border-card bg-primary ring-1 ring-primary/30" />
                                  <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                      <p className="text-sm font-medium">{entry.action}</p>
                                      <span className="font-mono text-[10px] text-muted-foreground">
                                        {entry.id}
                                      </span>
                                    </div>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                      <span className="font-mono text-primary">{entry.time}</span> ·{" "}
                                      {entry.handler}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="mt-4 text-sm text-muted-foreground">
                              No handling actions recorded for this item.
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {tab === 4 && (
                <div className="space-y-5">
                  <div className={`${panel} p-4`}>
                    <div className="relative">
                      <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        ref={searchRef}
                        className={`${input} py-3 pl-10 pr-24`}
                        placeholder="Search by evidence ID, type, account, device, or keyword…"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        aria-label="Search evidence"
                      />
                      <span className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-border bg-muted/60 px-2 py-1 font-mono text-[10px] text-muted-foreground sm:block">
                        {searchResults.length} result{searchResults.length === 1 ? "" : "s"}
                      </span>
                    </div>
                  </div>

                  <div className="grid items-start gap-5 xl:grid-cols-[0.85fr_1.15fr]">
                    <Panel
                      icon={Database}
                      title="Evidence results"
                      description="Select a record to open its forensic profile."
                    >
                      <div className="space-y-2">
                        {searchResults.length ? (
                          searchResults.map((item) => (
                            <button
                              key={item.id}
                              onClick={() => setSelectedId(item.id)}
                              className={`group flex w-full items-center gap-3 rounded-lg border p-3 text-left transition ${
                                selectedEvidence?.id === item.id
                                  ? "border-primary/40 bg-primary/[0.07]"
                                  : "border-border/70 bg-background/30 hover:border-primary/25 hover:bg-muted/40"
                              }`}
                            >
                              <div
                                className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${selectedEvidence?.id === item.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                              >
                                <FileText className="h-4 w-4" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span
                                    className={`font-mono text-xs font-semibold ${selectedEvidence?.id === item.id ? "text-primary" : ""}`}
                                  >
                                    {item.id}
                                  </span>
                                  <span className="text-[10px] text-muted-foreground">
                                    {item.time}
                                  </span>
                                </div>
                                <p className="mt-1 truncate text-xs text-muted-foreground">
                                  {item.desc}
                                </p>
                              </div>
                              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
                            </button>
                          ))
                        ) : (
                          <EmptyState
                            icon={Search}
                            title="No matching records"
                            detail="Try another ID, account, device, or keyword."
                          />
                        )}
                      </div>
                    </Panel>

                    <Panel
                      icon={Fingerprint}
                      title="Evidence profile"
                      description={
                        selectedEvidence
                          ? `Detailed examination of ${selectedEvidence.id}.`
                          : "Select a record to examine it."
                      }
                      action={
                        selectedEvidence ? (
                          <IntegrityBadge ok={integrity(selectedEvidence).ok} />
                        ) : undefined
                      }
                    >
                      {selectedEvidence ? (
                        <div>
                          <div className="rounded-xl border border-primary/20 bg-primary/[0.05] p-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div>
                                <p className="font-mono text-xl font-bold text-primary">
                                  {selectedEvidence.id}
                                </p>
                                <p className="mt-1 font-mono text-xs text-muted-foreground">
                                  {selectedEvidence.type}
                                </p>
                              </div>
                              <div className="rounded-lg border border-primary/20 bg-background/40 px-3 py-2 text-right">
                                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                                  Recorded at
                                </p>
                                <p className="mt-0.5 font-mono text-sm font-semibold">
                                  {selectedEvidence.time}
                                </p>
                              </div>
                            </div>
                            <p className="mt-5 border-t border-primary/15 pt-4 text-sm leading-6">
                              {selectedEvidence.desc}
                            </p>
                          </div>
                          <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            <InfoItem
                              icon={UserRound}
                              label="Associated account"
                              value={selectedEvidence.account}
                              boxed
                            />
                            <InfoItem
                              icon={Database}
                              label="Source device"
                              value={selectedEvidence.device}
                              boxed
                            />
                          </div>
                          <div className="mt-4 rounded-lg border border-border/70 bg-background/35 p-4">
                            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                              Integrity analysis
                            </p>
                            <p className="font-mono text-xs leading-5 text-muted-foreground">
                              {integrity(selectedEvidence).note}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <EmptyState
                          icon={FileText}
                          title="Nothing selected"
                          detail="Choose an evidence record from the results list."
                        />
                      )}
                    </Panel>
                  </div>
                </div>
              )}

              {tab === 5 && (
                <Panel
                  icon={Network}
                  title="Relationship map"
                  description={`${links.length} potential connections identified across ${evidence.length} evidence records.`}
                  action={
                    <span className="rounded-full border border-border bg-background/50 px-3 py-1 text-[10px] text-muted-foreground">
                      5 minute time window
                    </span>
                  }
                >
                  {links.length ? (
                    <div className="grid gap-3 lg:grid-cols-2">
                      {links.map((link) => (
                        <div
                          key={`${link.a}-${link.b}`}
                          className="group rounded-xl border border-border/70 bg-background/35 p-4 transition hover:border-primary/30 hover:bg-primary/[0.025]"
                        >
                          <div className="flex items-center gap-3">
                            <EvidenceNode id={link.a} />
                            <div className="relative flex flex-1 items-center justify-center">
                              <span className="h-px flex-1 bg-gradient-to-r from-primary/10 via-primary/60 to-primary/10" />
                              <span className="absolute grid h-7 w-7 place-items-center rounded-full border border-primary/30 bg-card text-primary">
                                <Link2 className="h-3.5 w-3.5" />
                              </span>
                            </div>
                            <EvidenceNode id={link.b} />
                          </div>
                          <div className="mt-4 flex flex-wrap gap-2 border-t border-border/60 pt-3">
                            {link.reason.split("; ").map((reason) => (
                              <span
                                key={reason}
                                className="rounded-md bg-muted/70 px-2 py-1 font-mono text-[10px] text-muted-foreground"
                              >
                                {reason}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      icon={Network}
                      title="No connections found"
                      detail="Register more evidence to discover shared attributes or nearby events."
                    />
                  )}
                  <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-muted-foreground">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    Connections indicate possible relationships for investigation, not proof of
                    causation.
                  </p>
                </Panel>
              )}

              {tab === 6 && (
                <Panel
                  icon={Clock3}
                  title="Chronological reconstruction"
                  description={`${evidence.length} evidence events ordered by their recorded time.`}
                >
                  <div className="mx-auto max-w-4xl py-2">
                    {timeline(evidence).map((item, index, events) => (
                      <div
                        key={item.id}
                        className="group relative grid grid-cols-[70px_28px_minmax(0,1fr)] gap-2 sm:grid-cols-[96px_36px_minmax(0,1fr)] sm:gap-4"
                      >
                        <div className="pt-5 text-right">
                          <p className="font-mono text-xs font-semibold text-primary sm:text-sm">
                            {item.time}
                          </p>
                          <p className="mt-1 font-mono text-[9px] text-muted-foreground">
                            {activeCase?.date}
                          </p>
                        </div>
                        <div className="relative flex justify-center">
                          {index < events.length - 1 && (
                            <span className="absolute bottom-0 top-0 w-px bg-border" />
                          )}
                          <span className="relative z-10 mt-5 grid h-7 w-7 place-items-center rounded-full border border-primary/30 bg-card shadow-sm transition group-hover:border-primary group-hover:shadow-glow">
                            <span className="h-2 w-2 rounded-full bg-primary" />
                          </span>
                        </div>
                        <div className="mb-4 rounded-xl border border-border/70 bg-background/35 p-4 transition group-hover:border-primary/25 group-hover:bg-primary/[0.025] sm:p-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-primary">
                                {item.id}
                              </span>
                              <TypeBadge value={item.type} />
                            </div>
                            <button
                              onClick={() => {
                                setSelectedId(item.id);
                                openTab(4);
                              }}
                              className="text-muted-foreground transition hover:text-primary"
                              aria-label={`Examine ${item.id}`}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-3 text-sm font-medium leading-6">{item.desc}</p>
                          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                            <span>
                              Account: <span className="font-mono">{item.account}</span>
                            </span>
                            <span>
                              Device: <span className="font-mono">{item.device}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Panel>
              )}

              {tab === 7 && (
                <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">
                  <Panel
                    icon={FileText}
                    title="Compiled case report"
                    description="A complete plain-text record of the active investigation."
                    action={
                      <button className={primaryButton} onClick={download}>
                        <Download className="h-4 w-4" />
                        Download .txt
                      </button>
                    }
                  >
                    <div className="overflow-hidden rounded-xl border border-border bg-background/70">
                      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-3">
                        <span className="h-2 w-2 rounded-full bg-destructive/70" />
                        <span className="h-2 w-2 rounded-full bg-chart-4/70" />
                        <span className="h-2 w-2 rounded-full bg-primary/70" />
                        <span className="ml-2 font-mono text-[10px] text-muted-foreground">
                          {activeCase?.id ?? "case"}_report.txt
                        </span>
                      </div>
                      <pre className="max-h-[650px] overflow-auto p-5 font-mono text-[11px] leading-6 text-foreground/85">
                        {report}
                      </pre>
                    </div>
                  </Panel>
                  <div className="space-y-4">
                    <Panel icon={FileCheck2} title="Report contents">
                      <div className="space-y-3">
                        {[
                          "Case summary",
                          "Evidence register",
                          "Integrity results",
                          "Chain of custody",
                          "Linked records",
                          "Incident timeline",
                          "Limitations",
                        ].map((item, index) => (
                          <div key={item} className="flex items-center gap-3 text-xs">
                            <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/10 font-mono text-[9px] text-primary">
                              {index + 1}
                            </span>
                            <span className="text-muted-foreground">{item}</span>
                            <Check className="ml-auto h-3.5 w-3.5 text-primary" />
                          </div>
                        ))}
                      </div>
                    </Panel>
                    <div className="rounded-xl border border-primary/20 bg-primary/[0.05] p-4">
                      <ShieldCheck className="h-5 w-5 text-primary" />
                      <p className="mt-3 text-sm font-semibold">Ready for submission</p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        Download the report and include it with your project documentation.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <footer className="mt-8 flex flex-col gap-2 border-t border-border/60 pt-5 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <p>CYBERCRIME SCENE SIMULATOR · CS-111 PROGRAMMING FUNDAMENTALS</p>
              <p className="font-mono">Fictional data · Educational use only</p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

function loadFile(set: (value: string) => void) {
  return (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    file.text().then((text) => {
      set(text);
      toast.success(`${file.name} loaded`, {
        description: "Review the contents, then validate the records.",
      });
    });
    event.target.value = "";
  };
}

function Panel({
  icon: Icon,
  title,
  description,
  action,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={`${panel} overflow-hidden`}>
      <div
        className={`flex flex-col gap-3 border-b border-border/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between ${description ? "sm:items-start" : ""}`}
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
            <Icon className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
            {description && (
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{description}</p>
            )}
          </div>
        </div>
        {action && <div className="shrink-0 self-start sm:self-auto">{action}</div>}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  detail,
  onClick,
  alert = false,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  detail: string;
  onClick: () => void;
  alert?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="group relative overflow-hidden rounded-xl border border-border/80 bg-card p-4 text-left shadow-panel transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 sm:p-5"
    >
      <div className="absolute right-0 top-0 h-20 w-20 translate-x-6 -translate-y-6 rounded-full bg-primary/[0.04] blur-2xl transition group-hover:bg-primary/10" />
      <div className="relative flex items-start justify-between gap-2">
        <div
          className={`grid h-9 w-9 place-items-center rounded-lg ${alert ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`}
        >
          <Icon className="h-[18px] w-[18px]" />
        </div>
        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>
      <p className="relative mt-4 font-mono text-2xl font-bold tracking-tight sm:text-[28px]">
        {value}
      </p>
      <p className="relative mt-1 text-xs font-medium sm:text-sm">{label}</p>
      <p className="relative mt-1 truncate text-[10px] text-muted-foreground sm:text-[11px]">
        {detail}
      </p>
    </button>
  );
}

function FieldLabel({ label, hint }: { label: string; hint?: string }) {
  return (
    <span className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-foreground/90">
      {label}
      {hint && (
        <span className="font-mono text-[10px] font-normal text-muted-foreground">{hint}</span>
      )}
    </span>
  );
}

function FileUpload({
  accept,
  onChange,
}: {
  accept: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <label className={`${secondaryButton} cursor-pointer`}>
      <Upload className="h-4 w-4" />
      Upload file
      <input type="file" accept={accept} className="sr-only" onChange={onChange} />
    </label>
  );
}

function InfoItem({
  icon: Icon,
  label,
  value,
  boxed = false,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  boxed?: boolean;
}) {
  return (
    <div className={boxed ? "rounded-lg border border-border/70 bg-background/35 p-4" : ""}>
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <p className="mt-1.5 break-words font-mono text-xs font-medium">{value}</p>
    </div>
  );
}

function TypeBadge({ value }: { value: string }) {
  return (
    <span className="inline-flex rounded-md border border-border/70 bg-muted/60 px-2 py-1 font-mono text-[10px] text-muted-foreground">
      {value.replaceAll("_", " ")}
    </span>
  );
}

function IntegrityBadge({ ok }: { ok: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold ${ok ? "border-primary/25 bg-primary/10 text-primary" : "border-destructive/30 bg-destructive/10 text-destructive"}`}
    >
      {ok ? <CheckCircle2 className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}
      {ok ? "PASS" : "FLAGGED"}
    </span>
  );
}

function EvidenceNode({ id }: { id: string }) {
  return (
    <div className="rounded-lg border border-primary/25 bg-primary/[0.07] px-3 py-2 text-center">
      <p className="font-mono text-[9px] text-muted-foreground">EVIDENCE</p>
      <p className="mt-0.5 font-mono text-xs font-bold text-primary">{id}</p>
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  detail,
}: {
  icon: LucideIcon;
  title: string;
  detail: string;
}) {
  return (
    <div className="grid min-h-48 place-items-center rounded-xl border border-dashed border-border p-6 text-center">
      <div>
        <div className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-muted text-muted-foreground">
          <Icon className="h-5 w-5" />
        </div>
        <p className="mt-3 text-sm font-semibold">{title}</p>
        <p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-muted-foreground">{detail}</p>
      </div>
    </div>
  );
}

function DataTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border/70">
      <table className="w-full min-w-[760px] border-collapse text-left text-xs">
        <thead className="bg-muted/50">
          <tr>
            {head.map((heading) => (
              <th
                key={heading}
                className="whitespace-nowrap border-b border-border/70 px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((row, index) => (
              <tr key={index} className="transition-colors hover:bg-primary/[0.025]">
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className="border-b border-border/50 px-4 py-3.5 last:border-b-0"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={head.length} className="px-4 py-10 text-center text-muted-foreground">
                No records to display
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
