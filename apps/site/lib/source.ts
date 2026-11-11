import { loader } from "fumadocs-core/source";
import { docs } from "collections/server";

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});

const publicDocPaths = new Set(["", "how-to-use", "themes", "project"]);

export function isPublicDoc(slugs?: string[]) {
  return publicDocPaths.has(slugs?.join("/") ?? "");
}

export function getPublicDocs() {
  return source.getPages().filter((page) => isPublicDoc(page.slugs));
}

export const publicSource = new Proxy(source, {
  get(target, property, receiver) {
    if (property === "getPages") return getPublicDocs;
    return Reflect.get(target, property, receiver);
  },
});
