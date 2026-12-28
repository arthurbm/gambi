/** Every docs page as Markdown, at its own address plus `.md`. */
import { getCollection } from "astro:content";
import type { APIRoute, GetStaticPaths } from "astro";
import { type DocsPage, toMarkdown } from "../lib/markdown";

export const getStaticPaths: GetStaticPaths = async () => {
  const pages = await getCollection("docs");
  return pages.map(({ body = "", data, id }) => {
    const path = id === "index" ? "" : id;
    const page: DocsPage = {
      body,
      description: data.description,
      path,
      title: data.title,
    };
    return { params: { slug: path || "index" }, props: { ...page } };
  });
};

export const GET: APIRoute<DocsPage> = ({ props }) =>
  new Response(toMarkdown(props), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
