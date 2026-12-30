import { readFile } from "node:fs/promises";

export const dynamic = "force-static";

export async function GET() {
  const body = await readFile(new URL("../../../../SKILLS.md", import.meta.url), "utf8");
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
