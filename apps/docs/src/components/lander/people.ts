/**
 * The four people on the page. These colours are lit by the scene, so some are
 * a touch brighter than their flat twins, `--g-*` in tokens.css.
 */
export const people = [
  { color: "#d3161c", key: "bibi", name: "Bibi", tool: "Qwen" },
  { color: "#0f86d6", key: "arthur", name: "Arthur", tool: "Codex" },
  {
    color: "#1b1c1f",
    colorDark: "#efeee8",
    key: "lu",
    name: "Lu",
    tool: "Claude Code",
  },
  { color: "#f0660a", key: "caio", name: "Caio", tool: "Llama" },
] as const;

export type PersonKey = (typeof people)[number]["key"];
