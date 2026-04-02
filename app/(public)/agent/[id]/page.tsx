import { redirect } from "next/navigation";

// Redirect old /agent/[id] routes to the new /user/[id] public profile
export default function AgentRedirectPage({ params }: { params: { id: string } }) {
  redirect(`/user/${params.id}`);
}
