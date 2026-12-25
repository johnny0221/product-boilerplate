import { getCurrentUser } from "@/auth/session";

export async function GET() {
  const user = await getCurrentUser();
  return Response.json(user ?? { error: "Unauthorized" }, {
    status: user ? 200 : 401,
    headers: { "Cache-Control": "private, no-store" },
  });
}
