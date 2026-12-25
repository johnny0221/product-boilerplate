import assert from "node:assert/strict";
import { test } from "node:test";
import { createAdminClient } from "@/lib/supabase/admin";
import { createPublicClient } from "@/lib/supabase/public";

test("Supabase clients reject missing, swapped and legacy keys without fallback", () => {
  process.env.SUPABASE_URL = "https://example.supabase.co";
  process.env.SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test";
  delete process.env.SUPABASE_SECRET_KEY;
  assert.throws(createAdminClient, /SUPABASE_SECRET_KEY/);
  process.env.SUPABASE_SECRET_KEY = "sb_publishable_test";
  process.env.SUPABASE_PUBLISHABLE_KEY = "sb_secret_test";
  assert.throws(createAdminClient, /SUPABASE_SECRET_KEY/);
  assert.throws(createPublicClient, /SUPABASE_PUBLISHABLE_KEY/);
  process.env.SUPABASE_SECRET_KEY = "legacy.jwt.key";
  assert.throws(createAdminClient, /SUPABASE_SECRET_KEY/);
});

test("each Supabase client sends only its own API key", async (t) => {
  process.env.SUPABASE_URL = "https://example.supabase.co";
  process.env.SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test";
  process.env.SUPABASE_SECRET_KEY = "sb_secret_test";
  const keys: (string | null)[] = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    keys.push(new Request(input, init).headers.get("apikey"));
    return Response.json([]);
  });
  await createAdminClient().from("example").select("id");
  await createPublicClient().from("example").select("id");
  assert.deepEqual(keys, ["sb_secret_test", "sb_publishable_test"]);
});
