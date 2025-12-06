import { useMutation } from "@tanstack/react-query";
import client from "../api/client";

export default function useSubmitForm() {
  return useMutation({
    mutationFn: async (payload: Record<string, any>) => {
      const { data } = await client.post("/form/submit", payload);
      return data;
    },
  });
}
