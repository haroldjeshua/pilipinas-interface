// Static file server for the registry during smoke testing.
// Serves apps/site/public/r as http://localhost:3100, so the full dep graph
// can be built with SITE_URL=http://localhost:3100 and smoke-installed without
// reaching the production registry. Used by CI.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";

const ROOT = resolve(import.meta.dirname, "..", "public");
const server = createServer((req, res) => {
  try {
    let path = decodeURIComponent((req.url ?? "/").split("?")[0]);
    if (path.endsWith("/")) path += "registry.json";
    const file = join(ROOT, path);
    if (!existsSync(file) || !file.startsWith(ROOT)) {
      res.writeHead(404, { "content-type": "application/json" });
      res.end(JSON.stringify({ error: "not found", path }));
      return;
    }
    res.writeHead(200, { "content-type": "application/json" });
    res.end(readFileSync(file));
  } catch (err) {
    res.writeHead(500, { "content-type": "text/plain" });
    res.end(String(err));
  }
});
server.listen(3100, () => console.log("static registry server on 3100"));
