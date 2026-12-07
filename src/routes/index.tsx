import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  SAMPLE_CASES, SAMPLE_CUSTODY, SAMPLE_EVIDENCE, buildReport, findLinks, integrity,
  parseCases, parseCustody, registerEvidence, search, timeline, type Custody, type Evidence,
} from "../lib/forensics";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cybercrime Scene Simulator — Digital Forensics Case Reconstruction" },
      { name: "description", content: "Register fictional evidence, track chain of custody, link records and reconstruct an incident timeline." },
    ],
  }),
  component: Index,
});

const MENU = ["Create / Load Case", "Register Evidence", "Integrity Check", "Chain of Custody", "Search & Examine", "Link Analysis", "Incident Timeline", "Generate Report"];

function Index() {
  const [tab, setTab] = useState(0);
  const [casesText, setCasesText] = useState(SAMPLE_CASES);
  const [evText, setEvText] = useState(SAMPLE_EVIDENCE);
  const [evidence, setEvidence] = useState<Evidence[]>(() => registerEvidence(SAMPLE_EVIDENCE).records);
  const [errors, setErrors] = useState<string[]>([]);
  const [custody, setCustody] = useState<Custody[]>(() => parseCustody(SAMPLE_CUSTODY));
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string>("EV001");
  const [form, setForm] = useState({ evId: "EV001", time: "19:00:00", handler: "Investigator_C", action: "Transferred to lab" });
  const cases = useMemo(() => parseCases(casesText), [casesText]);
  const kase = cases[0];
  const report = useMemo(() => buildReport(kase, evidence, custody), [kase, evidence, custody]);

  const register = () => { const r = registerEvidence(evText); setEvidence(r.records); setErrors(r.errors); };
  const addCustody = () => {
    if (!evidence.some((e) => e.id === form.evId) || !/^\d\d:\d\d:\d\d$/.test(form.time) || !form.handler || !form.action) return;
    setCustody([...custody, { id: `CO${String(custody.length + 1).padStart(3, "0")}`, ...form }]);
  };
  const tamper = (id: string) => setEvidence(evidence.map((e) => (e.id === id ? { ...e, desc: e.desc + " [edited]" } : e)));
  const download = () => {
    const url = URL.createObjectURL(new Blob([report], { type: "text/plain" }));
    const a = document.createElement("a"); a.href = url; a.download = "case_report.txt"; a.click(); URL.revokeObjectURL(url);
  };
  const loadFile = (set: (s: string) => void) => (ev: React.ChangeEvent<HTMLInputElement>) => { ev.target.files?.[0]?.text().then(set); };

  const box = "rounded border border-border bg-card p-4";
  const input = "w-full rounded border border-input bg-background px-2 py-1 font-mono text-sm";
  const btn = "rounded bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground hover:opacity-90";

  return (
    <div className="min-h-screen font-mono">
      <header className="border-b border-border px-6 py-5">
        <p className="text-xs tracking-widest text-primary">CS-111 · AIR UNIVERSITY · FICTIONAL DATA ONLY</p>
        <h1 className="mt-1 text-2xl font-bold">Cybercrime Scene Simulator</h1>
        <p className="text-sm text-muted-foreground">Digital Forensics Case Reconstruction {kase && <>· <span className="text-primary">{kase.id}</span> · {kase.status}</>}</p>
      </header>
      <div className="grid gap-6 p-6 md:grid-cols-[240px_minmax(0,1fr)]">
        <nav className="flex flex-col gap-1">
          {MENU.map((m, i) => (
            <button key={m} onClick={() => setTab(i)} className={`rounded px-3 py-2 text-left text-sm ${tab === i ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>
              [{i + 1}] {m}
            </button>
          ))}
        </nav>
        <main className="min-w-0 space-y-4">
          <h2 className="text-lg font-bold text-primary">&gt; {MENU[tab]}</h2>

          {tab === 0 && (<>
            <div className={box}>
              <label className="text-xs text-muted-foreground">cases.txt (ID|Title|Status|Date)</label>
              <textarea className={input + " mt-1 h-20"} value={casesText} onChange={(e) => setCasesText(e.target.value)} />
              <input type="file" accept=".txt" className="mt-2 text-xs" onChange={loadFile(setCasesText)} />
            </div>
            {kase && <div className={box}><p>Case ID: <b className="text-primary">{kase.id}</b></p><p>Title: {kase.title}</p><p>Status: {kase.status}</p><p>Opened: {kase.date}</p></div>}
          </>)}

          {tab === 1 && (<>
            <div className={box}>
              <label className="text-xs text-muted-foreground">evidence.csv (ID,Time,Type,Account,Device,Description) — leave ID blank to auto-assign</label>
              <textarea className={input + " mt-1 h-40"} value={evText} onChange={(e) => setEvText(e.target.value)} />
              <div className="mt-2 flex items-center gap-3"><button className={btn} onClick={register}>Validate & register</button><input type="file" accept=".csv,.txt" className="text-xs" onChange={loadFile(setEvText)} /></div>
            </div>
            {errors.length > 0 && <div className="rounded border border-destructive p-3 text-sm text-destructive">{errors.map((e) => <p key={e}>✗ {e}</p>)}</div>}
            <Table rows={evidence.map((e) => [e.id, e.time, e.type, e.account, e.device, e.desc])} head={["ID", "Time", "Type", "Account", "Device", "Description"]} />
          </>)}

          {tab === 2 && (
            <Table head={["ID", "Result", "Note", ""]} rows={evidence.map((e) => { const r = integrity(e); return [e.id, r.ok ? <span className="text-primary">PASS</span> : <span className="text-destructive">FLAG</span>, r.note, <button className="text-xs underline" onClick={() => tamper(e.id)}>simulate edit</button>]; })} />
          )}

          {tab === 3 && (<>
            <div className={box + " grid gap-2 sm:grid-cols-5"}>
              <select className={input} value={form.evId} onChange={(e) => setForm({ ...form, evId: e.target.value })}>{evidence.map((e) => <option key={e.id}>{e.id}</option>)}</select>
              <input className={input} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} aria-label="Time" />
              <input className={input} value={form.handler} onChange={(e) => setForm({ ...form, handler: e.target.value })} aria-label="Handler" />
              <input className={input} value={form.action} onChange={(e) => setForm({ ...form, action: e.target.value })} aria-label="Action" />
              <button className={btn} onClick={addCustody}>Record action</button>
            </div>
            {evidence.map((e) => { const h = custody.filter((c) => c.evId === e.id); return (
              <div key={e.id} className={box}><p className="font-bold text-primary">{e.id} <span className="font-normal text-muted-foreground">— {e.desc}</span></p>
                {h.length ? h.map((c) => <p key={c.id} className="text-sm">↳ {c.time} · {c.handler} · {c.action}</p>) : <p className="text-sm text-muted-foreground">No handling recorded</p>}</div>); })}
          </>)}

          {tab === 4 && (<>
            <input className={input} placeholder="Search by ID, type, account, device or keyword" value={q} onChange={(e) => setQ(e.target.value)} />
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-1">{search(evidence, q).map((e) => (
                <button key={e.id} onClick={() => setSel(e.id)} className={`block w-full rounded border px-3 py-2 text-left text-sm ${sel === e.id ? "border-primary" : "border-border"}`}>{e.id} · {e.type} · {e.account}</button>))}</div>
              {(() => { const e = evidence.find((x) => x.id === sel); return e && (
                <div className={box + " text-sm"}>{Object.entries({ ID: e.id, Time: e.time, Type: e.type, Account: e.account, Device: e.device, Description: e.desc, Integrity: integrity(e).note }).map(([k, v]) => <p key={k}><span className="text-muted-foreground">{k}:</span> {v}</p>)}</div>); })()}
            </div>
          </>)}

          {tab === 5 && <Table head={["Item A", "Item B", "Reason"]} rows={findLinks(evidence).map((l) => [l.a, l.b, l.reason])} />}

          {tab === 6 && (
            <ol className="border-l-2 border-primary pl-6">{timeline(evidence).map((e) => (
              <li key={e.id} className="relative mb-4"><span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-primary" />
                <p className="text-primary">{e.time} · {e.id}</p><p className="text-sm">{e.type} — {e.desc} <span className="text-muted-foreground">({e.account}, {e.device})</span></p></li>))}</ol>
          )}

          {tab === 7 && (<>
            <button className={btn} onClick={download}>Download case_report.txt</button>
            <pre className={box + " overflow-x-auto text-xs"}>{report}</pre>
          </>)}
        </main>
      </div>
    </div>
  );
}

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded border border-border">
      <table className="w-full text-sm"><thead className="bg-muted text-left"><tr>{head.map((h) => <th key={h} className="px-3 py-2">{h}</th>)}</tr></thead>
        <tbody>{rows.length ? rows.map((r, i) => <tr key={i} className="border-t border-border">{r.map((c, j) => <td key={j} className="px-3 py-2">{c}</td>)}</tr>) : <tr><td className="px-3 py-2 text-muted-foreground">No results</td></tr>}</tbody></table>
    </div>
  );
}
