import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

import { ProfileEditor } from "@/components/customers/ProfileEditor";
import { getCustomerProfile } from "@/lib/api";

export default async function CustomerEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  try {
    const profile = await getCustomerProfile(id);
    return <ProfileEditor initialProfile={profile} />;
  } catch {
    notFound();
  }
}