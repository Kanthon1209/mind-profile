import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

import { ProfileViewer } from "@/components/profile/ProfileViewer";
import { getCustomerProfile } from "@/lib/api";

export default async function CustomerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  try {
    const profile = await getCustomerProfile(id);
    return <ProfileViewer profile={profile} key={profile.id} />;
  } catch {
    notFound();
  }
}