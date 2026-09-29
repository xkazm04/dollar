import LandingShell from "@/components/landing/LandingShell";
import { parseView } from "@/components/landing/views";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { view } = await searchParams;
  return <LandingShell initialView={parseView(view)} />;
}
