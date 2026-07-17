/**
 * Next.js 16 proxy · runs on every request to refresh Supabase
 * cookies and gate /learn, /admin, and /my-tasks behind login.
 */
import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const requestHost = (
    req.headers.get("x-forwarded-host") ??
    req.headers.get("host") ??
    ""
  )
    .split(":")[0]
    .toLowerCase();
  const configuredSchoolHost = (
    process.env.SCHOOL_LOCAL_HOST ?? "school.skillies.ai"
  ).toLowerCase();
  const isSchoolHost =
    requestHost === configuredSchoolHost || requestHost === `www.${configuredSchoolHost}`;

  // school.skillies.ai gets clean public URLs while the established route
  // tree remains mounted at /skillies-school internally. Portal, learning,
  // admin, API and legal routes stay untouched.
  if (isSchoolHost) {
    if (path === "/skillies-school" || path.startsWith("/skillies-school/")) {
      const canonical = req.nextUrl.clone();
      canonical.pathname = path.slice("/skillies-school".length) || "/";
      return NextResponse.redirect(canonical, 308);
    }

    if (path === "/" || path === "/courses" || path.startsWith("/courses/")) {
      const internal = req.nextUrl.clone();
      internal.pathname =
        path === "/" ? "/skillies-school" : `/skillies-school${path}`;
      return NextResponse.rewrite(internal);
    }

    if (path === "/pricing") {
      return NextResponse.redirect("https://agents.skillies.ai/pricing", 308);
    }
  } else if (path === "/courses" || path.startsWith("/courses/")) {
    const legacy = req.nextUrl.clone();
    legacy.pathname = `/skillies-school${path}`;
    return NextResponse.redirect(legacy, 308);
  }

  const res = NextResponse.next({ request: req });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  // If Supabase isn't configured yet, skip auth — site stays in
  // pre-launch / under-construction mode.
  if (!url || !anonKey) {
    return res;
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return req.cookies.getAll();
      },
      setAll(toSet) {
        for (const { name, value, options } of toSet) {
          res.cookies.set(name, value, options);
        }
      },
    },
  });

  const { data } = await supabase.auth.getUser();
  const user = data.user;
  // Protect /learn
  if (path.startsWith("/learn") && !user) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("next", path);
    return NextResponse.redirect(loginUrl);
  }

  // Protect /admin against unauthenticated users. The admin-vs-student
  // authorization (is_admin check) lives on /admin/page.tsx itself,
  // server-side — keeping it there avoids RLS / Edge read subtleties
  // that can silently return a falsy is_admin and ping-pong admins to
  // /learn even when their profile row has is_admin = true.
  if (path.startsWith("/admin") && !user) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("next", path);
    return NextResponse.redirect(loginUrl);
  }

  // ── One-device-per-account enforcement is DISABLED ─────────────────
  // The DB columns (`profiles.bound_device_id`, `device_bound_at`) and
  // the `/api/auth/claim-device` endpoint still exist, but the middleware
  // no longer redirects to /login?locked=1 on a device mismatch. Flip
  // this feature back on by uncommenting the block in git history.
  // ───────────────────────────────────────────────────────────────────

  // Already-logged-in users hitting /login → bounce to their dashboard.
  // Admins → /admin, employees (team members) → /my-tasks, everyone
  // else → /student. /learn is a dynamic route with no index page, so
  // we never use it as default.
  if (path === "/login" && user) {
    let next = req.nextUrl.searchParams.get("next");
    if (!next) {
      // Read is_admin first (always present). Admins are never affected
      // by the team-member lookup below.
      const { data: profile } = await supabase
        .from("profiles")
        .select("is_admin")
        .eq("id", user.id)
        .maybeSingle();
      if (profile?.is_admin) {
        next = "/admin";
      } else {
        // Employees → /my-tasks. Done as a separate read so that if the
        // is_team_member column doesn't exist yet (migration not run),
        // only this query fails — it falls back to /student instead of
        // breaking the redirect for everyone.
        const { data: tm } = await supabase
          .from("profiles")
          .select("is_team_member")
          .eq("id", user.id)
          .maybeSingle();
        next = tm?.is_team_member ? "/my-tasks" : "/student";
      }
    }
    return NextResponse.redirect(new URL(next, req.url));
  }

  return res;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|pdf)$).*)",
  ],
};
