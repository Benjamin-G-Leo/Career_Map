const BASE = "https://openrouter.ai/api/v1";

export type Profile = {
  interests: string;
  minSalary: string;
  education: string;
  location: string;
  extra: string;
};

export type Career = {
  title: string;
  why: string;
  salaryRange: string;
  education: string;
  outlook: string;
  nextSteps: string[];
  sources: string[];
};

const MAX_CAREERS = 15;

const str = (v: unknown): string =>
  typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "";
const strList = (v: unknown): string[] =>
  Array.isArray(v) ? v.map(str).filter(Boolean).slice(0, 10) : [];

/** Model output is untrusted: keep only well-formed careers with plain-string fields. */
function normalize(raw: unknown): Career[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((x): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x))
    .map((x) => ({
      title: str(x.title),
      why: str(x.why),
      salaryRange: str(x.salaryRange) || "Not available",
      education: str(x.education) || "Not specified",
      outlook: str(x.outlook),
      nextSteps: strList(x.nextSteps),
      sources: strList(x.sources).filter((u) => /^https?:\/\//i.test(u)),
    }))
    .filter((c) => c.title)
    .slice(0, MAX_CAREERS);
}

type ORModel = {
  id: string;
  name: string;
  pricing?: { prompt?: string; completion?: string };
};

const isFree = (m: ORModel) =>
  m.id.endsWith(":free") &&
  Number(m.pricing?.prompt ?? "1") === 0 &&
  Number(m.pricing?.completion ?? "1") === 0;

export async function checkKey(key: string) {
  // Free endpoint that validates the key without spending credits.
  const r = await fetch(`${BASE}/auth/key`, {
    headers: { Authorization: `Bearer ${key}` },
  });
  if (r.status === 401 || r.status === 403) {
    throw new Error("OpenRouter rejected this key. Check it and try again.");
  }
  if (!r.ok) throw new Error(`Could not verify the key (${r.status}).`);
}

export async function listFreeModels(key: string) {
  const r = await fetch(`${BASE}/models`, {
    headers: { Authorization: `Bearer ${key}` },
  });
  if (!r.ok) throw new Error(`Could not load models (${r.status}). Check your key.`);
  const data = (await r.json()).data as ORModel[];
  return data.filter(isFree).map((m) => ({ id: m.id, name: m.name }));
}

async function recommendOnce(
  key: string,
  model: string,
  profile: Profile,
  useWebSearch: boolean,
): Promise<Career[]> {
  // Hard guard: never send a request to a non-free model.
  if (!model.endsWith(":free")) throw new Error("Only free models are allowed.");

  const prompt = `You are a career advisor. Suggest 12 different careers for this person (between 10 and 15), ordered from best fit to weakest, with a mix of obvious and less obvious options. Keep each field concise.
Interests: ${profile.interests}
Minimum desired annual salary: ${profile.minSalary || "not specified"}
Education they're willing to pursue: ${profile.education || "not specified"}
Location: ${profile.location || "not specified"}
Other notes: ${profile.extra || "none"}

Reply with ONLY a JSON array (no markdown). Each item:
{"title":string,"why":string,"salaryRange":string,"education":string,"outlook":string,"nextSteps":string[],"sources":string[]}
"sources" are URLs only if you actually used them; otherwise []. Say salaries are estimates if unsure.`;

  const body: Record<string, unknown> = {
    model,
    messages: [{ role: "user", content: prompt }],
  };
  if (useWebSearch) body.plugins = [{ id: "web", max_results: 3 }];

  const r = await fetch(`${BASE}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (r.status === 429) {
    throw new Error(
      "Rate limit reached. Free models allow 20 requests/minute, and about 50/day per account if you have under $10 in credits (the daily cap is shared across all free models). If it's the per-minute limit, wait a moment or try another free model; if it's the daily cap, try again tomorrow.",
    );
  }
  if (!r.ok) {
    const t = await r.text();
    throw new Error(`OpenRouter error ${r.status}: ${t.slice(0, 200)}`);
  }
  const text: string = (await r.json()).choices?.[0]?.message?.content ?? "";
  const match = text.match(/\[[\s\S]*\]/);
  if (!match) throw new Error("The model didn't return usable results. Try another model.");
  const careers = normalize(JSON.parse(match[0]));
  if (!careers.length) throw new Error("The model didn't return usable results. Try another model.");
  return careers;
}

export async function recommend(
  key: string,
  model: string,
  profile: Profile,
  useWebSearch: boolean,
): Promise<Career[]> {
  try {
    return await recommendOnce(key, model, profile, useWebSearch);
  } catch (e) {
    // Retry once only for malformed output; never for rate limits or auth errors.
    if (e instanceof SyntaxError || /usable results/.test((e as Error).message)) {
      return await recommendOnce(key, model, profile, useWebSearch);
    }
    throw e;
  }
}
