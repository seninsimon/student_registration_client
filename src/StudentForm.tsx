import { useState } from "react";
import useFormFields from "./hooks/useFormFields";
import useSubmitForm from "./hooks/useSubmitForm";
import useSubmissions from "./hooks/useSubmissions";
import type { FormField, Submission } from "./types";

export default function StudentForm() {
  const { data: fields } = useFormFields();
  const { data: submissions } = useSubmissions();
  const submitForm = useSubmitForm();
  const [formData, setFormData] = useState<Record<string, any>>({});

  if (!fields) return <p className="text-gray-600 text-sm">Loading form...</p>;

  const handleChange = (label: string, value: string) => {
    setFormData((prev) => ({ ...prev, [label]: value }));
  };

  const handleSubmit = () => {
    submitForm.mutate(formData, {
      onSuccess: () => setFormData({}),
    });
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-lg border border-gray-200 p-6 space-y-6">
      <h2 className="text-xl font-semibold text-[#1F2937]">
        Student Registration
      </h2>

      <div className="space-y-4">
        {fields
          .filter((field: FormField) => field.is_active) // ⬅️ only active fields shown
          .map((field: FormField) => (
            <div key={field.field_label} className="space-y-1">
              <label className="text-sm font-medium text-gray-700">
                {field.field_label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>

              {field.field_type === "dropdown" ? (
                <select
                  value={formData[field.field_label] || ""}
                  onChange={(e) =>
                    handleChange(field.field_label, e.target.value)
                  }
                  className="inputStyle"
                >
                  <option value="">Select</option>
                  {field.options?.map((opt: string) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.field_type}
                  placeholder={field.placeholder}
                  value={formData[field.field_label] || ""}
                  onChange={(e) =>
                    handleChange(field.field_label, e.target.value)
                  }
                  className="inputStyle"
                />
              )}
            </div>
          ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={submitForm.isPending}
        className="w-full bg-[#1F2937] text-white py-2 rounded-md font-medium hover:opacity-90 disabled:opacity-60 transition"
      >
        {submitForm.isPending ? "Submitting..." : "Submit"}
      </button>

      <div className="pt-4 border-t border-gray-200 space-y-4">
        <h3 className="text-md font-semibold text-[#1F2937]">Submissions</h3>

        {submissions?.map((item: Submission) => (
          <div
            key={item.id}
            className="bg-[#F9FAFB] border border-gray-200 rounded-md p-4 space-y-2"
          >
            {Object.entries(item.data).map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between text-sm text-gray-700"
              >
                <span className="font-medium">{label}</span>
                <span className="text-gray-600">{value || "-"}</span>
              </div>
            ))}
          </div>
        ))}

        {submissions?.length === 0 && (
          <p className="text-sm text-gray-500">No submissions yet.</p>
        )}
      </div>
    </div>
  );
}
