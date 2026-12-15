import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = { title: "Software Design" };

export default function SoftwareDesignPage() {
  return <ServicePage slug="software-design" />;
}
