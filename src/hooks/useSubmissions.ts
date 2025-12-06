import { useQuery } from "@tanstack/react-query";
import client from "../api/client";
import type { Submission } from "../types";

export default function useSubmissions() {
  return useQuery<Submission[]>({
    queryKey: ["submissions"],
    queryFn: async () => {
      const { data } = await client.get("/form/responses");
      return data;
    },
  });
}
