import type { Metadata } from "next";
import ServiceDetail, { serviceMetadata } from "@/components/demo/ServiceDetail";

type Props = { params: Promise<{ locale: string; hizmet: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, hizmet } = await params;
  return serviceMetadata("sac-ekimi", hizmet, locale);
}

export default async function Page({ params }: Props) {
  const { locale, hizmet } = await params;
  return <ServiceDetail id="sac-ekimi" hizmet={hizmet} locale={locale} />;
}
