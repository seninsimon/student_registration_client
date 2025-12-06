import { useMutation, useQueryClient } from "@tanstack/react-query";
import client from "../api/client";

export default function useDeactivateField() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (field_label: string) => {
      const { data } = await client.post("/form/deactivate-field", {
        field_label,
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["form-fields"] });
    },
  });
}
