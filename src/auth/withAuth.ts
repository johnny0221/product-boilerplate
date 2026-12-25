import "server-only";
import type { NextRequest } from "next/server";
import { getCurrentUser } from "./session";
import type { AuthUser } from "./types";

type RouteParams = Record<string, string | string[] | undefined>;

export function withAuth<Params extends RouteParams = RouteParams>(
  handler: (
    request: NextRequest,
    context: { user: AuthUser; params: Promise<Params> },
  ) => Response | Promise<Response>,
) {
  return async (request: NextRequest, { params }: { params: Promise<Params> }) => {
    const user = await getCurrentUser();
    if (!user) {
      return Response.json(
        { error: "Unauthorized" },
        {
          status: 401,
          headers: { "Cache-Control": "private, no-store" },
        },
      );
    }
    return handler(request, { user, params });
  };
}
