import { PlastoneApp } from "@/components/PlastoneApp";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("en", "/");

export default function HomePage() {
  return <PlastoneApp initialLocale="en" />;
}
