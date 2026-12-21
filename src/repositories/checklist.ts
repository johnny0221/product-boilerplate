import { createClient } from "@supabase/supabase-js";

type Task = { id: number; title: string; done: boolean };

export async function listTasks(): Promise<Task[]> {
  const source = process.env.DATA_SOURCE ?? "demo";
  if (source === "demo") {
    return [
      { id: 1, title: "Start the app", done: true },
      { id: 2, title: "Connect Supabase", done: false },
      { id: 3, title: "Deploy to Vercel", done: false },
    ];
  }
  if (source !== "supabase") throw new Error("Unknown DATA_SOURCE");

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Missing Supabase configuration");

  const db = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await db.from("launch_tasks").select("id,title,done").order("id");
  if (error) throw error;
  return data;
}
