import { useState } from "react";

import api from "../api/axios";

export default function DocumentUpload() {
  const [file, setFile] = useState(null);

  const [summary, setSummary] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleUpload = async () => {
    try {
      if (!file) return;

      setLoading(true);

      const formData = new FormData();

      formData.append("file", file);

      const res = await api.post(
        "/documents/upload",
        formData
      );

      setSummary(res.data.summary);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        AI Document Analyzer
      </h1>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
      />

      <button
        onClick={handleUpload}
        className="bg-black text-white px-6 py-2 rounded ml-4"
      >
        {loading
          ? "Analyzing..."
          : "Upload"}
      </button>

      {summary && (
        <div className="mt-8 border p-6 rounded">
          <h2 className="text-xl font-bold mb-4">
            AI Summary
          </h2>

          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}