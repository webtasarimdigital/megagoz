import type { Metadata } from "next";
import BranchLanding, { branchMetadata } from "@/components/demo/BranchLanding";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return branchMetadata("medikal-estetik", locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  return <BranchLanding id="medikal-estetik" locale={locale} />;
}
