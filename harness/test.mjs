// npm test: self-checks for the robots, verdict and precision logic.
import assert from "node:assert/strict";
import { robotsAllows, latestVerdicts, keepCurrent, score } from "./lib.mjs";

const robots = `User-agent: *\nDisallow: /cart\nDisallow: /*.pdf$\nAllow: /cart/help\n\nUser-agent: BadBot\nUser-agent: ui-ux-audit\nDisallow: /private`;
assert.equal(robotsAllows(robots, "/"), true, "our own group applies, not *");
assert.equal(robotsAllows(robots, "/private/x"), false);
assert.equal(robotsAllows(robots, "/cart"), true, "only our group counts once it exists");
assert.equal(robotsAllows("User-agent: *\nDisallow: /cart\nAllow: /cart/help", "/cart/x"), false);
assert.equal(robotsAllows("User-agent: *\nDisallow: /cart\nAllow: /cart/help", "/cart/help"), true, "longest rule wins");
assert.equal(robotsAllows("User-agent: *\nDisallow: /*.pdf$", "/a.pdf"), false);
assert.equal(robotsAllows("User-agent: *\nDisallow: /*.pdf$", "/a.pdf?x"), true);
assert.equal(robotsAllows("User-agent: *\nDisallow: /", "/"), false);
assert.equal(robotsAllows("User-agent: *\nDisallow:", "/"), true, "empty Disallow allows all");
assert.equal(robotsAllows("", "/"), true);

const lines = [
  { run: "a/1", id: "contrast:home", rule: "r1", verdict: "wrong", at: 1 },
  { run: "a/1", id: "contrast:home", rule: "r1", verdict: "correct", at: 2 },
  { run: "a/1", id: "radii:home", rule: "r2", verdict: "wrong", at: 3 },
  { run: "b/1", id: "radii:home", rule: "r2", verdict: "correct", at: 4 },
  { run: "a/1", id: "missed-5", verdict: "missed", note: "menu hides on desktop", at: 5 },
  { run: "a/1", id: "missed-6", verdict: "missed", note: "no price", at: 6 },
];
const v = latestVerdicts(lines);
assert.equal(v.length, 5, "re-marking replaces; missed notes all stay");
const s = score(v);
assert.deepEqual(s.rules.map((r) => [r.key, r.correct, r.wrong, r.precision]), [["r2", 1, 1, 0.5], ["r1", 1, 0, 1]]);
assert.equal(s.missed.length, 2);
assert.deepEqual(s.runs.find((r) => r.key === "a/1"), { key: "a/1", correct: 1, wrong: 1, precision: 0.5 });
// Rules and paths compare in one encoded form, whatever case or encoding each side used.
assert.equal(robotsAllows("User-agent: *\nDisallow: /café", "/caf%C3%A9"), false);
assert.equal(robotsAllows("User-agent: *\nDisallow: /caf%c3%a9", "/caf%C3%A9/x"), false);
assert.equal(robotsAllows("User-agent: *\nDisallow: /caf%C3%A9", "/café"), false);
assert.equal(robotsAllows("User-agent: *\nDisallow: /café", "/cafe"), true);

// A mark on a finding the run no longer produces drops out; missed notes stay.
const current = keepCurrent(v, new Map([["a/1", new Set(["contrast:home"])], ["b/1", new Set()]]));
assert.deepEqual(current.map((x) => x.id), ["contrast:home", "missed-5", "missed-6"]);
console.log("ok");
