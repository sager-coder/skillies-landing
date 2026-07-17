/**
 * /skillies-school · the consumer landing page.
 *
 * Now includes the courses catalog inline (between the financial proof
 * block and the "What you actually learn" modules), fetched server-side
 * so anon visitors see the catalog without a client round-trip.
 */
import type { Metadata } from "next";
import SkilliesSchoolContent from "@/components/skillies/SkilliesSchoolContent";
import CoursesSection from "@/components/skillies-school/CoursesSection";
import type { CourseCardData } from "@/components/skillies-school/CourseCard";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Amazon KDP, taught from the work",
  description:
    "Learn the Amazon KDP methodology behind 63 published books and ₹8,71,982 in royalties. Practical, self-paced and founder-taught from Kerala.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Learn the work behind the royalty · Skillies School",
    description:
      "A practical Amazon KDP curriculum built from 63 published books — honest expectations, founder-taught context and no passive-income promises.",
    url: "/",
    type: "website",
  },
};

export const dynamic = "force-dynamic";

export default async function SkilliesSchoolPage() {
  // Catalog of published courses. Until the v2 schema migration runs
  // (adds is_published / sort_order columns), this query may fail
  // silently — we degrade gracefully to "Coming soon".
  let courses: CourseCardData[] = [];
  let enrolledIds: string[] = [];
  let userPhone: string | null = null;
  let isLoggedIn = false;

  const hasSupabase = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

  if (hasSupabase) {
    try {
      const supabase = await createSupabaseServerClient();
      const { data } = await supabase
        .from("courses")
        .select(
          "id, title, short_description, mentor_name, duration_label, thumbnail_url, total_lessons, status, is_published, sort_order",
        )
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });
      courses = (data || []).map((c) => ({
        id: c.id,
        title: c.title,
        short_description: c.short_description ?? null,
        mentor_name: c.mentor_name ?? null,
        duration_label: c.duration_label ?? null,
        thumbnail_url: c.thumbnail_url ?? null,
        total_lessons: c.total_lessons ?? null,
        status: c.status,
      }));

      const {
        data: { user },
      } = await supabase.auth.getUser();
      isLoggedIn = Boolean(user);

      if (user) {
        const [{ data: profile }, { data: enrollments }] = await Promise.all([
          supabase.from("profiles").select("phone").eq("id", user.id).maybeSingle(),
          supabase.from("enrollments").select("course_id").eq("user_id", user.id),
        ]);
        userPhone = profile?.phone ?? null;
        enrolledIds = (enrollments || []).map((e) => e.course_id);
      }
    } catch {
      // Public marketing stays available if the LMS backend or its schema
      // is temporarily unavailable. The catalog renders its honest empty state.
    }
  }

  return (
    <SkilliesSchoolContent
      coursesSlot={
        <CoursesSection
          courses={courses}
          enrolledIds={enrolledIds}
          isLoggedIn={isLoggedIn}
          userPhone={userPhone}
        />
      }
    />
  );
}
