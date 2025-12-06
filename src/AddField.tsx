import { useState } from "react";
import useAddField from "./hooks/useAddFields";
import useDeactivateField from "./hooks/useDeactivateField";
import useActivateField from "./hooks/useActivateField";
import useFormFields from "./hooks/useFormFields";
import type { FormField } from "./types";

export default function AddField() {
  const { data: fields, isLoading } = useFormFields();
  const addField = useAddField();
  const deactivate = useDeactivateField();
  const activate = useActivateField();

  const [field, setField] = useState({
    field_label: "",
    field_type: "text",
    required: false,
    placeholder: "",
    options: "",
    order_index: 1,
  });

  const handleSubmit = () => {
    const payload = {
      ...field,
      options:
        field.field_type === "dropdown"
          ? field.options.split(",").map((o) => o.trim())
          : null,
    };

    addField.mutate(payload, {
      onSuccess: () => {
        setField({
          field_label: "",
          field_type: "text",
          required: false,
          placeholder: "",
          options: "",
          order_index: 1,
        });
      },
    });
  };

  if (isLoading) return <p className="text-gray-600 text-sm">Loading fields...</p>;

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-lg border border-gray-200 p-6 space-y-4">
      <h2 className="text-lg font-semibold text-[#1F2937]">Manage Fields</h2>

      <div className="space-y-3">
        {fields?.map((f: FormField) => (
          <div
            key={f.field_label}
            className={`flex justify-between items-center px-3 py-2 border rounded-md ${
              f.is_active ? "bg-[#F9FAFB]" : "bg-gray-200"
            } border-gray-300`}
          >
            <span className="font-medium text-gray-800">{f.field_label}</span>

            {f.is_active ? (
              <button
                onClick={() => deactivate.mutate(f.field_label)}
                disabled={deactivate.isPending}
                className="bg-red-600 text-white px-3 py-1 rounded-md text-sm hover:opacity-90 disabled:opacity-60 transition"
              >
                {deactivate.isPending ? "..." : "Deactivate"}
              </button>
            ) : (
              <button
                onClick={() => activate.mutate(f.field_label)}
                disabled={activate.isPending}
                className="bg-green-600 text-white px-3 py-1 rounded-md text-sm hover:opacity-90 disabled:opacity-60 transition"
              >
                {activate.isPending ? "..." : "Activate"}
              </button>
            )}
          </div>
        ))}
      </div>

      <h3 className="text-md font-semibold text-[#1F2937] pt-2">Add New Field</h3>

      {/* Field Label */}
      <input
        placeholder="Field Label"
        value={field.field_label}
        onChange={(e) => setField({ ...field, field_label: e.target.value })}
        className="inputStyle"
      />

      {/* Field Type */}
      <select
        value={field.field_type}
        onChange={(e) => setField({ ...field, field_type: e.target.value })}
        className="inputStyle"
      >
        <option value="text">Text</option>
        <option value="number">Number</option>
        <option value="dropdown">Dropdown</option>
      </select>

      {/* Placeholder */}
      <input
        placeholder="Placeholder"
        value={field.placeholder}
        onChange={(e) => setField({ ...field, placeholder: e.target.value })}
        className="inputStyle"
      />

      {/* Dropdown Options */}
      {field.field_type === "dropdown" && (
        <input
          placeholder="Options (comma separated)"
          value={field.options}
          onChange={(e) => setField({ ...field, options: e.target.value })}
          className="inputStyle"
        />
      )}

      {/* Order Index */}
      <input
        type="number"
        placeholder="Order Index"
        value={field.order_index}
        onChange={(e) =>
          setField({ ...field, order_index: Number(e.target.value) })
        }
        className="inputStyle"
      />

      <label className="flex items-center gap-2 text-gray-700 text-sm">
        <input
          type="checkbox"
          checked={field.required}
          onChange={(e) => setField({ ...field, required: e.target.checked })}
          className="cursor-pointer"
        />
        Required
      </label>

      <button
        onClick={handleSubmit}
        disabled={addField.isPending}
        className="w-full bg-[#1F2937] text-white py-2 rounded-md font-medium hover:opacity-90 disabled:opacity-60 transition"
      >
        {addField.isPending ? "Adding..." : "Add Field"}
      </button>
    </div>
  );
}
