import { experimentsSource } from "@/lib/source";
import { getMDXComponents } from "@/components/mdx";
import { DocsBody, DocsPage } from "fumadocs-ui/layouts/docs/page";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = experimentsSource.getPage([slug]);

  if (!page) notFound();

  const MDXContent = page.data.body;

  return (
    <DocsPage toc={page.data.toc} full={false}>
      <DocsBody>
        <Link
          href="/experiments"
          className="text-sm font-medium mb-6 inline-block text-fd-muted-foreground hover:text-fd-foreground transition-colors"
        >
          ← Back to experiments
        </Link>
        <MDXContent components={getMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return experimentsSource
    .getPages()
    .filter((p) => p.slugs.length > 0)
    .map((page) => ({
      slug: page.slugs[0],
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = experimentsSource.getPage([slug]);
  if (!page) return null;

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
