import { redirect } from "next/navigation";

// Redirect old /agent/[id] routes to the new /user/[id] public profile
export default async function AgentRedirectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  redirect(`/user/${id}`);
}
