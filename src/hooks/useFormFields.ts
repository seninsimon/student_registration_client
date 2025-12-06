import { useQuery } from "@tanstack/react-query";
import client from "../api/client";
import type { FormField } from "../types";

export default function useFormFields() {
  return useQuery<FormField[]>({
    queryKey: ["form-fields"],
    queryFn: async () => {
      const { data } = await client.get("/form/fields");
      return data;
    },
  });
}
