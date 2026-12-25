import assert from "node:assert/strict";
import { Module } from "node:module";
import { test } from "node:test";
import type { NextRequest } from "next/server";

// Stub only the server session boundary; no Logto configuration or cookies needed.
const session = { getCurrentUser: async () => null };
const path = require.resolve("@/auth/session");
const stub = new Module(path);
stub.exports = session;
stub.loaded = true;
require.cache[path] = stub;
const { withAuth }: typeof import("@/auth/withAuth") = require("@/auth/withAuth");
delete require.cache[path];

const request = new Request("https://example.com/items/42") as NextRequest;
const params = Promise.resolve({ id: "42" });

test("withAuth blocks signed-out requests without calling the handler", async () => {
  const handler = withAuth(() => assert.fail("protected handler ran"));
  const response = await handler(request, { params });
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), { error: "Unauthorized" });
});

test("withAuth passes the session user, request and dynamic route params", async (t) => {
  const user = { id: "user-1", name: null };
  t.mock.method(session, "getCurrentUser", async () => user);
  const handler = withAuth<{ id: string }>(async (req, context) => {
    assert.equal(req, request);
    assert.deepEqual(context.user, user);
    assert.equal((await context.params).id, "42");
    return new Response(null, { status: 204 });
  });
  assert.equal((await handler(request, { params })).status, 204);
});
