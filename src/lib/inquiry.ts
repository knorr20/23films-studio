export type Inquiry = { email: string; note: string; timing: string; budget: string };

export function parseInquiry(value: unknown): Inquiry | null {
  if (!value || typeof value !== "object") return null;
  const fields = value as Record<string, unknown>;
  if (fields.website) return null;
  const read = (name: string) => typeof fields[name] === "string" ? fields[name].trim() : "";
  const email = read("email"), note = read("note"), timing = read("timing"), budget = read("budget");
  if (email.length > 200 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)
    || !note || note.length > 3000 || timing.length > 100 || budget.length > 100
    || /[\r\n\0]/.test(email + timing + budget)) return null;
  return { email, note, timing, budget };
}

export function formatBrief({ email, note, timing, budget }: Inquiry) {
  return [email, note, timing && "Timeline — " + timing, budget && "Budget — " + budget].filter(Boolean).join("\n\n");
}
