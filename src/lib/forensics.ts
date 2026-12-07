export type Case = { id: string; title: string; status: string; date: string };
export type Evidence = { id: string; time: string; type: string; account: string; device: string; desc: string; baseline?: number };
export type Custody = { id: string; evId: string; time: string; handler: string; action: string };
export type Link = { a: string; b: string; reason: string };

export const SAMPLE_CASES = `CASE-014|Possible Unauthorised Data Access|OPEN|18-11-2026`;
export const SAMPLE_EVIDENCE = `EV001,18:04:10,LOGIN_RECORD,user_17,DEV-04,Failed sign-in record
EV002,18:07:30,FILE_RECORD,user_17,DEV-04,Restricted folder viewed
EV003,18:05:55,LOGIN_RECORD,user_17,DEV-04,Successful sign-in after retries
EV004,18:12:02,EMAIL_RECORD,user_09,DEV-11,Attachment forwarded externally
EV005,18:10:40,USB_RECORD,user_09,DEV-04,Removable drive connected`;
export const SAMPLE_CUSTODY = `CO001,EV001,18:20:00,Investigator_A,Imported sample evidence
CO002,EV002,18:22:15,Investigator_A,Imported sample evidence
CO003,EV001,18:40:00,Investigator_B,Reviewed and sealed`;

export function parseCases(text: string): Case[] {
  return text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((l) => {
    const [id = "", title = "", status = "", date = ""] = l.split("|").map((s) => s.trim());
    return { id, title, status, date };
  });
}

const TIME = /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/;

/** Validates evidence lines; assigns IDs to blanks and rejects duplicates or missing fields. */
export function registerEvidence(text: string): { records: Evidence[]; errors: string[] } {
  const records: Evidence[] = [];
  const errors: string[] = [];
  const seen = new Set<string>();
  text.split(/\r?\n/).forEach((raw, i): void => {
    const line = raw.trim();
    if (!line) return;
    const f = line.split(",").map((s) => s.trim());
    if (f.length < 6) { errors.push(`Line ${i + 1}: expected 6 fields, found ${f.length}`); return; }
    let [id, time, type, account, device, ...rest] = f as string[];
    const desc = rest.join(",");
    if (!time || !type || !account || !device || !desc) { errors.push(`Line ${i + 1}: a required field is empty`); return; }
    if (!TIME.test(time)) { errors.push(`Line ${i + 1}: invalid time "${time}" (use HH:MM:SS)`); return; }
    if (!id) {
      let n = records.length + 1;
      while (seen.has(`EV${String(n).padStart(3, "0")}`)) n++;
      id = `EV${String(n).padStart(3, "0")}`;
    }
    if (seen.has(id)) { errors.push(`Line ${i + 1}: duplicate evidence ID ${id}`); return; }
    seen.add(id);
    const rec: Evidence = { id, time, type, account, device, desc };
    rec.baseline = checksum(rec);
    records.push(rec);
  });
  return { records, errors };
}

/** Simple simulated checksum — not cryptographic. */
export function checksum(e: Evidence): number {
  const s = [e.id, e.time, e.type, e.account, e.device, e.desc].join("|");
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003;
  return h;
}

export function integrity(e: Evidence): { ok: boolean; note: string } {
  const missing = (["time", "type", "account", "device", "desc"] as const).filter((k) => !e[k]);
  if (missing.length) return { ok: false, note: `Missing: ${missing.join(", ")}` };
  const now = checksum(e);
  if (e.baseline !== undefined && now !== e.baseline) return { ok: false, note: `Changed (baseline ${e.baseline}, now ${now})` };
  return { ok: true, note: `Intact (checksum ${now})` };
}

export function parseCustody(text: string): Custody[] {
  return text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((l) => {
    const [id = "", evId = "", time = "", handler = "", ...a] = l.split(",").map((s) => s.trim());
    return { id, evId, time, handler, action: a.join(",") };
  });
}

export const toSec = (t: string) => { const [h = 0, m = 0, s = 0] = t.split(":").map(Number); return h * 3600 + m * 60 + s; };

export function search(list: Evidence[], q: string): Evidence[] {
  const s = q.trim().toLowerCase();
  if (!s) return list;
  return list.filter((e) => [e.id, e.type, e.account, e.device, e.desc].some((v) => v.toLowerCase().includes(s)));
}

/** Links items sharing an account or device, or within `windowSec` of each other. */
export function findLinks(list: Evidence[], windowSec = 300): Link[] {
  const out: Link[] = [];
  for (let i = 0; i < list.length; i++)
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i]!, b = list[j]!;
      const r: string[] = [];
      if (a.account === b.account) r.push(`same account ${a.account}`);
      if (a.device === b.device) r.push(`same device ${a.device}`);
      const d = Math.abs(toSec(a.time) - toSec(b.time));
      if (d <= windowSec) r.push(`${d}s apart`);
      if (r.length) out.push({ a: a.id, b: b.id, reason: r.join("; ") });
    }
  return out;
}

export const timeline = (list: Evidence[]) => [...list].sort((a, b) => toSec(a.time) - toSec(b.time));

export function buildReport(c: Case | undefined, ev: Evidence[], cu: Custody[]): string {
  const L: string[] = [];
  L.push(`CASE REPORT | ${c?.id ?? "NO-CASE"} | Evidence: ${ev.length} | Custody entries: ${cu.length} | Timeline: generated`);
  L.push("=".repeat(72));
  if (c) L.push(`Title: ${c.title}`, `Status: ${c.status}`, `Opened: ${c.date}`);
  L.push("", "EVIDENCE REGISTER");
  ev.forEach((e) => L.push(`${e.id} | ${e.time} | ${e.type} | ${e.account} | ${e.device} | ${e.desc}`));
  L.push("", "INTEGRITY RESULTS");
  ev.forEach((e) => { const r = integrity(e); L.push(`${e.id}: ${r.ok ? "PASS" : "FLAG"} - ${r.note}`); });
  L.push("", "CHAIN OF CUSTODY");
  cu.forEach((x) => L.push(`${x.id} | ${x.evId} | ${x.time} | ${x.handler} | ${x.action}`));
  L.push("", "LINKED RECORDS");
  findLinks(ev).forEach((l) => L.push(`${l.a} <-> ${l.b}: ${l.reason}`));
  L.push("", "INCIDENT TIMELINE");
  timeline(ev).forEach((e) => L.push(`${e.time}  ${e.id}  ${e.type}  ${e.desc}`));
  L.push("", "LIMITATIONS",
    "- All data is fictional and supplied through files.",
    "- Integrity check is a simple simulated checksum, not cryptographic verification.",
    "- Links are possible relationships, not proof.");
  return L.join("\n");
}
