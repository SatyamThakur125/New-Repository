import { useState } from "react";

export default function AIChat() {
  const [message, setMessage] = useState("");

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        AI Workspace
      </h1>

      <textarea
        className="w-full border p-4 rounded"
        rows="4"
        placeholder="Ask anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button
        className="bg-black text-white px-6 py-2 mt-4 rounded"
      >
        Send
      </button>
    </div>
  );
}