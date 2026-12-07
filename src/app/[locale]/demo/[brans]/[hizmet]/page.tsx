import { permanentRedirect } from "next/navigation";
import { getPathname } from "@/i18n/navigation";
import { getBranch, branchHref, serviceHref } from "@/data/branches";

export default async function DemoServiceRedirect({ params }: { params: Promise<{ locale: string; brans: string; hizmet: string }> }) {
  const { locale, brans, hizmet } = await params;
  const b = getBranch(brans);
  if (!b) permanentRedirect(getPathname({ href: "/", locale }));
  if (b.id === "goz" || !b.services.some((s) => s.slug === hizmet)) permanentRedirect(getPathname({ href: branchHref(b.id), locale }));
  permanentRedirect(getPathname({ href: serviceHref(b.id, hizmet), locale }));
}
