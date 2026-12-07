import { describe, it, expect } from "vitest";
import { registerEvidence, integrity, findLinks, timeline } from "../lib/forensics";

describe("forensics rules", () => {
  it("rejects duplicate evidence IDs", () => {
    const r = registerEvidence("EV001,18:00:00,A,u,d,x\nEV001,18:01:00,A,u,d,y");
    expect(r.records).toHaveLength(1);
    expect(r.errors[0]).toMatch(/duplicate/);
  });
  it("assigns an ID when blank", () => {
    expect(registerEvidence(",18:00:00,A,u,d,x").records[0]!.id).toBe("EV001");
  });
  it("flags changed records", () => {
    const e = registerEvidence("EV001,18:00:00,A,u,d,x").records[0]!;
    expect(integrity(e).ok).toBe(true);
    expect(integrity({ ...e, desc: "tampered" }).ok).toBe(false);
  });
  it("links shared account and sorts timeline", () => {
    const { records } = registerEvidence("EV1,18:10:00,A,u1,d1,x\nEV2,18:00:00,B,u1,d2,y");
    expect(findLinks(records)[0]!.reason).toContain("same account u1");
    expect(timeline(records)[0]!.id).toBe("EV2");
  });
});
