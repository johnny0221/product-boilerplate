import assert from "node:assert/strict";
import { test } from "node:test";
import { GET } from "@/app/api/checklist/route";

test("demo returns checklist progress without a database", async () => {
  process.env.DATA_SOURCE = "demo";
  const response = await GET();
  assert.equal(response.status, 200);
  const { tasks, completed } = await response.json();
  assert.equal(tasks.length, 3);
  assert.equal(completed, 1);
});

test("Supabase rows determine progress", async (t) => {
  process.env.DATA_SOURCE = "supabase";
  process.env.SUPABASE_URL = "https://example.supabase.co";
  process.env.SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test";
  const tasks = [{ id: 1, title: "Ship", done: false }];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    assert.equal(url.pathname, "/rest/v1/launch_tasks");
    return Response.json(tasks);
  });
  const response = await GET();
  assert.deepEqual(await response.json(), { tasks, completed: 0 });
});

test("missing configuration fails without leaking details or serving demo data", async (t) => {
  process.env.DATA_SOURCE = "supabase";
  delete process.env.SUPABASE_URL;
  t.mock.method(console, "error", () => {});
  const response = await GET();
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: "Checklist unavailable" });
});
