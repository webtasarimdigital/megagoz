import { permanentRedirect } from "next/navigation";
import { getPathname } from "@/i18n/navigation";

export default async function DemoRedirect({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  permanentRedirect(getPathname({ href: "/", locale }));
}
