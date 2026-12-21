import { getChecklist } from "@/services/checklist";

export async function GET() {
  try {
    return Response.json(await getChecklist());
  } catch (error) {
    console.error("Checklist unavailable", error);
    return Response.json({ error: "Checklist unavailable" }, { status: 503 });
  }
}
