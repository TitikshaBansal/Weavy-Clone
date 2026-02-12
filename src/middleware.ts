import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Webhook routes are public; all other matched routes are protected
const isPublicRoute = createRouteMatcher(["/api/webhooks(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) return;
  await auth.protect();
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/"],
};


