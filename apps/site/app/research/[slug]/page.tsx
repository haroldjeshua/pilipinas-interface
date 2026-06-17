import { redirect } from "next/navigation";

export default async function ResearchSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  redirect(`/docs/research/${slug}`)
}
