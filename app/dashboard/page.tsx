import { redirect } from "next/navigation";

// skillies.ai/dashboard used to render the old KDP course dashboard
// (royalties/Etsy/cohort views — the Kindle-publishing product). Retired from
// the platform surface (founder, 2026-07-03): anyone landing here expecting
// the product now reaches the real console. KDP students keep /student.
export default function DashboardRedirect() {
  redirect("https://agents.skillies.ai/dashboard");
}
