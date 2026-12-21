import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { Checklist } from "@/services/checklist";

export function useChecklistQuery() {
  return useQuery({
    queryKey: ["checklist"],
    queryFn: async ({ signal }) => (await axios.get<Checklist>("/api/checklist", { signal })).data,
    retry: 1,
  });
}
