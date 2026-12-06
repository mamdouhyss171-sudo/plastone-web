import { PlastoneApp } from "@/components/PlastoneApp";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("en", "/en");

export default function EnglishPage() {
  return <PlastoneApp initialLocale="en" />;
}
