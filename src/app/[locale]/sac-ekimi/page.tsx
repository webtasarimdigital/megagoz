import type { Metadata } from "next";
import BranchLanding, { branchMetadata } from "@/components/demo/BranchLanding";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return branchMetadata("sac-ekimi", locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  return <BranchLanding id="sac-ekimi" locale={locale} />;
}
