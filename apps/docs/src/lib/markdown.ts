/**
 * A docs page as plain Markdown, for agents: imports gone, components turned
 * into what they say, and links that lead to other Markdown pages.
 */
import { type AgentTask, agentPrompt } from "../prompts";

const SITE = "https://gambi.sh";
const CODE_BLOCK = /(^[ \t]*```[\s\S]*?^[ \t]*```[ \t]*$)/m;
const IMPORT = /^import .* from .*;\n/gm;
const PROMPT = /<AgentPrompt(?:\s+task="(\w+)")?\s*\/>/g;
const CARD =
  /[ \t]*<LinkCard\s+title="([^"]*)"\s+description="([^"]*)"\s+href="([^"]*)"\s*\/>/g;
const TAB =
  /^[ \t]*<TabItem label="([^"]*)"[^>]*>\n([\s\S]*?)^[ \t]*<\/TabItem>\n/gm;
const LEADING_SPACE = /^ */;
const ASIDE = /^:::\w+(?:\[([^\]]*)\])?\n/gm;
const ASIDE_END = /^:::[ \t]*\n?/gm;
const WRAPPER =
  /^[ \t]*<\/?(?:Tabs|TabItem|CardGrid|Steps|div|Fragment|How|Step)\b[^>]*>[ \t]*\n/gm;
const SELF_CLOSED = /^[ \t]*<[A-Z]\w*\b[^>]*\/>[ \t]*\n/gm;
const WIRING = /<Wiring\b[^>]*>\s*([\s\S]*?)\s*<\/Wiring>/g;
const FENCE_LOOK = / (?:wrap|frame="[^"]*")/g;
const JSX_COMMENT = /\{\/\*[\s\S]*?\*\/\}\n?/g;
const ANCHOR = / <a id="[^"]*" ?(?:\/>|><\/a>)/g;
const PAGE_LINK = /\]\((\/[\w\-/]*?)\/?(#[^)]*)?\)/g;
const BLANK_LINES = /\n{3,}/g;

const toMarkdownLink = (_: string, path: string, hash = "") =>
  `](${SITE}${path || "/index"}.md${hash})`;

const cleanProse = (text: string, locale: string | undefined) =>
  text
    .replace(IMPORT, "")
    .replace(JSX_COMMENT, "")
    .replace(
      PROMPT,
      (_, task: AgentTask = "setup") =>
        `\`\`\`\`text\n${agentPrompt(task, locale)}\n\`\`\`\``
    )
    .replace(WIRING, "_$1_")
    .replace(CARD, "- [$1]($3): $2")
    .replace(ASIDE, (_, title = "Note") => `**${title}**\n\n`)
    .replace(ASIDE_END, "")
    .replace(WRAPPER, "")
    .replace(SELF_CLOSED, "")
    .replace(ANCHOR, "")
    .replace(PAGE_LINK, toMarkdownLink);

/** Drops the fence's display options. The code itself is left alone. */
const cleanCode = (block: string) => {
  const [fence = "", ...lines] = block.split("\n");
  return [fence.replace(FENCE_LOOK, ""), ...lines].join("\n");
};

/** Tabs become a bold label and their content, moved back to the margin. */
const openTabs = (body: string) =>
  body.replace(TAB, (_, label: string, content: string) => {
    const [margin = ""] = LEADING_SPACE.exec(content) ?? [];
    const lines = content
      .split("\n")
      .map((line) =>
        line.startsWith(margin) ? line.slice(margin.length) : line
      );
    return `\n**${label}**\n\n${lines.join("\n")}\n`;
  });

export interface DocsPage {
  body: string;
  description: string | undefined;
  /** Address of the page, without the slashes around it. */
  path: string;
  title: string;
}

export const toMarkdown = (page: DocsPage): string => {
  const locale = page.path.startsWith("pt-br") ? "pt-br" : undefined;
  const body = openTabs(page.body)
    .split(CODE_BLOCK)
    .map((part, index) =>
      index % 2 === 1 ? cleanCode(part) : cleanProse(part, locale)
    )
    .join("")
    .replace(BLANK_LINES, "\n\n")
    .trim();
  const intro = page.description ? `> ${page.description}\n\n` : "";
  const address = page.path ? `${SITE}/${page.path}/` : `${SITE}/`;
  return `# ${page.title}\n\n${intro}Source: ${address}\n\n${body}\n`;
};
