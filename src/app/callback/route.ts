import { handleSignIn } from "@logto/next/server-actions";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { logtoConfig } from "@/auth/config";

export async function GET(request: NextRequest) {
  if (!logtoConfig) return new Response(null, { status: 404 });
  try {
    await handleSignIn(logtoConfig, request.nextUrl.searchParams);
  } catch {
    redirect("/?auth=failed");
  }
  redirect("/");
}
