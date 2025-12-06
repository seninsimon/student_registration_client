// src/types.ts
// src/types.ts
export interface FormField {
  field_label: string;
  field_type: string;
  required: boolean;
  placeholder?: string;
  options: string[] | null; // dropdown or null for text/number
  order_index: number;
  is_active: boolean;
}

export interface Submission {
  id: number;
  data: Record<string, any>;
  submitted_at: string;
}
