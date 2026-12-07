import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { reviewPacket, verifyReview } from "./check-review.mjs";

function fixture() {
  const brief = Buffer.from(JSON.stringify({ question: "When is borrowing available?", language: "en" }));
  const manuscript = Buffer.from("# Borrowing hours\n\nThe library opens at nine.");
  const report = {
    writer: "writer",
    facts: [{
      quote: "The library opens at nine.",
      source: "https://example.org/library",
      locator: "Opening hours",
    }],
    reviews: [],
  };
  const packet = reviewPacket(brief, manuscript, report);
  report.reviews.push({
    reviewer: "editor",
    packetSha256: packet.packetSha256,
    outcome: "approved",
    evidence: "The opening-hours page supports the stated time.",
  });
  return { brief, manuscript, report };
}

test("packet and approval run outside the skill folder with plain text and no project files", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "blog-skill-"));
  try {
    const { brief, manuscript, report } = fixture();
    const cwd = path.join(root, "unrelated workspace");
    await mkdir(cwd);
    const files = ["brief.json", "article draft.txt", "review.json"].map((name) => path.join(root, name));
    await Promise.all([brief, manuscript, JSON.stringify(report)].map((value, index) => writeFile(files[index], value)));
    const script = fileURLToPath(new URL("./check-review.mjs", import.meta.url));
    const packet = spawnSync(process.execPath, [script, "packet", ...files], { cwd, encoding: "utf8" });
    assert.equal(packet.status, 0, packet.stderr);
    assert.equal(JSON.parse(packet.stdout).packetSha256, report.reviews[0].packetSha256);
    const result = spawnSync(process.execPath, [script, "verify", ...files], { cwd, encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(JSON.parse(result.stdout).reviewerCount, 1);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("changing the brief, manuscript, or source makes the recorded review stale", () => {
  const { brief, manuscript, report } = fixture();
  assert.throws(() => verifyReview(Buffer.concat([brief, Buffer.from("\n")]), manuscript, report), /different packet/);
  assert.throws(() => verifyReview(brief, Buffer.concat([manuscript, Buffer.from("\n")]), report), /different packet/);
  report.facts[0].locator = "Updated opening hours";
  assert.throws(() => verifyReview(brief, manuscript, report), /different packet/);
});

test("same-author, duplicate, and changes-requested responses do not count as approval", () => {
  const { brief, manuscript, report } = fixture();
  const [review] = report.reviews;
  assert.throws(() => verifyReview(brief, manuscript, {
    ...report, reviews: [{ ...review, reviewer: " Writer " }],
  }), /distinct/);
  assert.throws(() => verifyReview(brief, manuscript, {
    ...report, reviews: [review, review],
  }), /distinct/);
  assert.throws(() => verifyReview(brief, manuscript, {
    ...report, reviews: [{ ...review, outcome: "changes_requested" }],
  }), /no approval/);
});

test("facts point to the manuscript and empty evidence has a reason", () => {
  const { brief, manuscript, report } = fixture();
  assert.throws(() => reviewPacket(brief, Buffer.from("Different text"), report), /quote is missing/);
  assert.throws(() => reviewPacket(brief, manuscript, { facts: [] }), /Explain why/);
  assert.match(reviewPacket(brief, manuscript, {
    facts: [],
    noFactsReason: "The draft describes a personal preference.",
  }).packetSha256, /^[a-f0-9]{64}$/);
});
