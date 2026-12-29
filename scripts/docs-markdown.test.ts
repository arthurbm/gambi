/**
 * Agents read the docs as Markdown (apps/docs/src/pages/[...slug].md.ts). Every
 * page has to survive that: no component left behind, no link to nowhere, and
 * a description short enough for its line in llms.txt.
 */
import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { toMarkdown } from "../apps/docs/src/lib/markdown";

const DOCS = join(import.meta.dir, "../apps/docs/src/content/docs");
const PAGE = /\.mdx?$/;
const INDEX = /(?:^|\/)index$/;
const FRONTMATTER = /^---\n([\s\S]*?)\n---\n/;
const FENCES = /^ *(`{3,})[\s\S]*?^ *\1 *$/gm;
const INLINE_CODE = /`[^`\n]*`/g;
const LEFTOVER = /^import .+ from|<\/?[A-Z]\w*|\{\/\*/m;
const LINK = /\]\(https:\/\/gambi\.sh\/([^)#]*?)\.md(?:#[^)]*)?\)/g;
const ROOT_LINK = /\]\(\/[^)]*\)/;
const MAX_DESCRIPTION = 160;

const field = (frontmatter: string, name: string) =>
  new RegExp(`^${name}: *(.+)$`, "m")
    .exec(frontmatter)?.[1]
    ?.replace(/^["']|["']$/g, "") ?? "";

const pages = readdirSync(DOCS, { encoding: "utf8", recursive: true })
  .filter((file) => PAGE.test(file))
  .map((file) => {
    const source = readFileSync(join(DOCS, file), "utf8");
    const frontmatter = FRONTMATTER.exec(source)?.[1] ?? "";
    const path = file
      .replaceAll("\\", "/")
      .replace(PAGE, "")
      .replace(INDEX, "");
    return {
      description: field(frontmatter, "description"),
      markdown: toMarkdown({
        body: source.replace(FRONTMATTER, ""),
        description: field(frontmatter, "description"),
        path: path === "index" ? "" : path,
        title: field(frontmatter, "title"),
      }),
      path: path || "index",
    };
  });
const known = new Set(pages.map(({ path }) => path));

describe("docs as Markdown", () => {
  for (const { description, markdown, path } of pages) {
    test(path, () => {
      const prose = markdown.replace(FENCES, "").replace(INLINE_CODE, "");
      expect(prose).not.toMatch(LEFTOVER);
      expect(prose).not.toMatch(ROOT_LINK);
      const missing = [...prose.matchAll(LINK)]
        .map(([, target = ""]) => target)
        .filter((target) => !known.has(target));
      expect(missing).toEqual([]);
      expect(description.length).toBeGreaterThan(0);
      expect(description.length).toBeLessThanOrEqual(MAX_DESCRIPTION);
    });
  }
});

test("code keeps its indentation, inside a tab and outside", () => {
  const code = "```ts wrap\nconst a = {\n  run() {\n    go();\n  },\n};\n```\n";
  const tab = code.replace(/^(?=.)/gm, "    ");
  const markdown = toMarkdown({
    body: `${code}\n<Tabs>\n  <TabItem label="Node">\n${tab}  </TabItem>\n</Tabs>\n\n- one\n    - nested\n`,
    description: "",
    path: "x",
    title: "X",
  });
  const plain = code.replace(" wrap", "").trimEnd();
  expect(markdown).toBe(
    `# X\n\nSource: https://gambi.sh/x/\n\n${plain}\n\n**Node**\n\n${plain}\n\n- one\n    - nested\n`
  );
});
