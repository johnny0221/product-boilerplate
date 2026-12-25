import { withAuth } from "@/auth/withAuth";

export const GET = withAuth((_request, { user }) =>
  Response.json(user, { headers: { "Cache-Control": "private, no-store" } }),
);
