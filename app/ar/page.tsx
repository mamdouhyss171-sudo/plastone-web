import { PlastoneApp } from "@/components/PlastoneApp";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("ar", "/ar");

export default function ArabicPage() {
  return <PlastoneApp initialLocale="ar" />;
}
