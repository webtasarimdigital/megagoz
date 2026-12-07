import { permanentRedirect } from "next/navigation";
import { getPathname } from "@/i18n/navigation";
import { getBranch, branchHref } from "@/data/branches";

export default async function DemoBranchRedirect({ params }: { params: Promise<{ locale: string; brans: string }> }) {
  const { locale, brans } = await params;
  const b = getBranch(brans);
  permanentRedirect(getPathname({ href: b ? branchHref(b.id) : "/", locale }));
}
