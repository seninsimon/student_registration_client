import { useMutation } from "@tanstack/react-query";
import client from "../api/client";

export default function useAddField() {
  return useMutation({
    mutationFn: async (payload: any) => {
      const { data } = await client.post("/form/add-field", payload);
      return data;
    },
  });
}
