import { useState } from "react";
import AddField from "./AddField";
import StudentForm from "./StudentForm";

export default function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB] px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-sm p-6 space-y-4 border border-gray-100">
        
        <button
          onClick={() => setShowAdmin(!showAdmin)}
          className="w-full text-center bg-[#1F2937] text-white py-2 rounded-md hover:opacity-90 transition font-medium"
        >
          {showAdmin ? "Back to Form" : "Add New Field"}
        </button>

        <div className="space-y-4">
          {showAdmin ? <AddField /> : <StudentForm />}
        </div>

      </div>
    </div>
  );
}
