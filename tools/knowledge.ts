// Builds the public section catalog from the same localized text as the search box.
type Language = "en" | "fa";
type Section = { p: string; id: string; t: string; x: string };
type Metadata = {
  concepts?: string[];
  questions?: Record<Language, string[]>;
  related?: string[];
};
type Page = { id: string; source: string; license: string; sections: Record<string, Metadata> };

const sectionId = (page: string, anchor: string) => anchor ? page + "#" + anchor : page;

export async function writeKnowledge(
  out: string,
  site: string,
  version: string,
  pages: Page[],
  sections: Record<Language, Section[]>,
) {
  const directory = out + "/knowledge";
  const pageById = new Map(pages.map((page) => [page.id, page]));
  const annotations = new Map<string, Metadata>();
  for (const page of pages) {
    for (const [anchor, metadata] of Object.entries(page.sections)) {
      annotations.set(sectionId(page.id, anchor), metadata);
    }
  }

  const results: { name: string; text: string; records: number }[] = [];
  const search = { en: [], fa: [] } as Record<Language, (Section & { questions?: string[] })[]>;
  for (const lang of ["en", "fa"] as const) {
    const ids = new Set<string>();
    const lines = [];
    for (const section of sections[lang]) {
      const { p, id, t, x } = section;
      const page = pageById.get(p);
      const key = sectionId(p, id);
      if (!page || ids.has(key)) throw new Error(`Invalid section in the ${lang} catalog: ${key}`);
      ids.add(key);
      const data = annotations.get(key);
      const questions = data?.questions?.[lang];
      search[lang].push(questions ? { ...section, questions } : section);
      lines.push(JSON.stringify({
        id: key,
        lang,
        title: t,
        text: x,
        url: `${site}${lang}/${p}.html${id ? "#" + encodeURIComponent(id) : ""}`,
        source: page.source,
        license: page.license,
        ...(questions ? { questions } : {}),
        ...(data?.concepts ? { concepts: data.concepts } : {}),
        ...(data?.related ? { related: data.related } : {}),
      }));
    }
    for (const [id, data] of annotations) {
      for (const target of [id, ...(data.related ?? [])]) {
        if (!ids.has(target)) throw new Error(`Knowledge section missing from the ${lang} export: ${target}`);
      }
    }
    results.push({ name: `sections-${lang}.jsonl`, text: lines.join("\n") + "\n", records: lines.length });
  }

  Deno.mkdirSync(directory, { recursive: true });
  const files = [];
  for (const result of results) {
    const bytes = new TextEncoder().encode(result.text);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const sha256 = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    Deno.writeFileSync(`${directory}/${result.name}`, bytes);
    files.push({ name: result.name, records: result.records, bytes: bytes.length, sha256 });
  }
  Deno.writeTextFileSync(
    directory + "/manifest.json",
    JSON.stringify({ schema: 1, bookVersion: version, files }, null, 2) + "\n",
  );
  return search;
}
