import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const nonempty = (value) => typeof value === "string" && value.trim().length > 0;
const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const sha256 = (value) => createHash("sha256").update(value).digest("hex");

function canonicalValue(value) {
  if (Array.isArray(value)) return value.map(canonicalValue);
  if (!isRecord(value)) return value;
  return Object.fromEntries(
    Object.keys(value).sort().map((key) => [key, canonicalValue(value[key])]),
  );
}

export function reviewPacket(briefBytes, manuscriptBytes, report) {
  const brief = JSON.parse(briefBytes.toString("utf8"));
  assert.ok(isRecord(brief) && nonempty(brief.question) && nonempty(brief.language),
    "Brief must include question and language");

  const manuscript = manuscriptBytes.toString("utf8");
  assert.ok(nonempty(manuscript), "Manuscript is empty");
  assert.ok(isRecord(report) && Array.isArray(report.facts), "Review record must include a facts array");
  if (report.facts.length === 0) {
    assert.ok(nonempty(report.noFactsReason), "Explain why no facts need source checking");
  }
  for (const [index, fact] of report.facts.entries()) {
    assert.ok(isRecord(fact) && nonempty(fact.quote) && nonempty(fact.source) && nonempty(fact.locator),
      `Fact ${index + 1} must include quote, source, and locator`);
    assert.ok(manuscript.includes(fact.quote), `Fact ${index + 1} quote is missing from the manuscript`);
  }

  const packet = {
    briefSha256: sha256(briefBytes),
    manuscriptSha256: sha256(manuscriptBytes),
  };
  const evidence = { facts: report.facts };
  if (report.facts.length === 0) evidence.noFactsReason = report.noFactsReason;
  const packetSha256 = sha256(JSON.stringify(canonicalValue({ ...packet, ...evidence })));
  return { ...packet, packetSha256 };
}

function identity(value) {
  assert.ok(nonempty(value), "Writer and reviewer identifiers must be nonempty strings");
  return value.normalize("NFKC").trim().toLowerCase();
}

export function verifyReview(briefBytes, manuscriptBytes, report) {
  const packet = reviewPacket(briefBytes, manuscriptBytes, report);
  const identities = new Set([identity(report.writer)]);
  assert.ok(Array.isArray(report.reviews) && report.reviews.length > 0, "No independent review recorded");
  for (const [index, review] of report.reviews.entries()) {
    assert.ok(isRecord(review), `Review ${index + 1} must be an object`);
    const reviewer = identity(review.reviewer);
    assert.ok(!identities.has(reviewer), "Writer and reviewer identifiers must be distinct");
    assert.equal(review.packetSha256, packet.packetSha256, `Review ${index + 1} is for a different packet`);
    assert.equal(review.outcome, "approved", `Review ${index + 1} has no approval`);
    assert.ok(nonempty(review.evidence), `Review ${index + 1} must explain its approval`);
    identities.add(reviewer);
  }
  return { ...packet, verified: true, reviewerCount: report.reviews.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const [mode, brief, manuscript, review, ...extra] = process.argv.slice(2);
    assert.ok(["packet", "verify"].includes(mode) && brief && manuscript && review && !extra.length,
      "Usage: check-review.mjs <packet|verify> <brief.json> <manuscript> <review.json>");
    const check = mode === "packet" ? reviewPacket : verifyReview;
    const result = check(readFileSync(brief), readFileSync(manuscript), JSON.parse(readFileSync(review, "utf8")));
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
