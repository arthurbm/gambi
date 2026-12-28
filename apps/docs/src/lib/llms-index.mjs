/**
 * The page list at the top of llms.txt, built from the sidebar and from each
 * page's description, so an agent can fetch the one page it needs.
 */
import { existsSync, readFileSync } from "node:fs";

const DOCS = new URL("../content/docs/", import.meta.url);
const DESCRIPTION = /^description:\s*(.+)$/m;
const QUOTES = /^["']|["']$/g;

/** @param {string} slug */
const describe = (slug) => {
  const file = ["mdx", "md"]
    .map((extension) => new URL(`${slug}.${extension}`, DOCS))
    .find((url) => existsSync(url));
  if (!file) {
    throw new Error(`The sidebar lists ${slug}, which has no page.`);
  }
  const [, text = ""] = DESCRIPTION.exec(readFileSync(file, "utf8")) ?? [];
  return text.trim().replace(QUOTES, "");
};

/**
 * @param {{ label: string, items: { label: string, slug: string }[] }[]} sidebar
 * @param {string} site
 */
export const llmsIndex = (sidebar, site) =>
  sidebar
    .map(({ label, items }) =>
      [
        `## ${label}`,
        "",
        ...items.map(
          (item) =>
            `- [${item.label}](${site}/${item.slug}.md): ${describe(item.slug)}`
        ),
      ].join("\n")
    )
    .join("\n\n");
