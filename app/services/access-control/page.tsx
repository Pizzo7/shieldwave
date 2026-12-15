import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = { title: "Access Control" };

export default function AccessControlPage() {
  return <ServicePage slug="access-control" />;
}
