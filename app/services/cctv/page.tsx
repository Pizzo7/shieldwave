import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = { title: "CCTV Installation" };

export default function CctvPage() {
  return <ServicePage slug="cctv" />;
}
