import { notFound } from "next/navigation";
import { LinkPageView } from "@/components/LinkPageView";
import { getLinkPage } from "@/services/linkPages.service";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function SlugPage({ params }: PageProps) {
  const { slug } = await params;
  const linkPage = await getLinkPage(slug);

  if (!linkPage) {
    notFound();
  }

  return <LinkPageView page={linkPage} />;
}
