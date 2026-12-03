import type { Unit } from "./content";

export const coursePaths = [
  "Foundations",
  "Everyday communication",
  "Script and reading",
  "Intermediate communication",
  "Advanced communication",
] as const;
export type CoursePath = typeof coursePaths[number];

export function coursePath(unit: Unit): CoursePath {
  if (unit.id === "kn-u1" || unit.id === "kn-u2" || unit.id === "ja-u1" || unit.id.endsWith("-drinks") ||
    /^(kn-course-unit-first-meetings|ja-course-counters)/.test(unit.id)) return "Foundations";
  if (unit.id === "ja-u2" || /(?:kana|script|^ja-reading-unit|^kn-lit-unit)/.test(unit.id)) return "Script and reading";
  if (/^(?:kn-advanced-unit-(?:work-writing|document-review|reports-and-requests|project-logistics)|ja-advanced-(?:register|editorial|professional-language|grammar-in-use))$/.test(unit.id)) return "Advanced communication";
  if (/^(?:kn|ja)-advanced-|(?:tense|grammar|particles|conditionals|case-markers)/.test(unit.id)) {
    return "Intermediate communication";
  }
  return "Everyday communication";
}
