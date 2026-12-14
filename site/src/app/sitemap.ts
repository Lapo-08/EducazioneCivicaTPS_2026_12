import type { MetadataRoute } from "next";
import { ERAS, eraHref, LAB, labHref, SITE } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/storia/", ...ERAS.map((e) => eraHref(e.slug)), "/laboratorio/", ...LAB.map((l) => labHref(l.slug)),
    "/come-funziona-llm/", "/confronto-modelli/", "/applicazioni/", "/risorse/", "/glossario/"];
  return paths.map((p) => ({ url: SITE.url + p }));
}
