import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = { title: "Networking Solutions" };

export default function NetworkingPage() {
  return <ServicePage slug="networking" />;
}
