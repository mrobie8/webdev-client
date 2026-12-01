"use client";
import { useState } from "react";
import * as client from "./client";

export default function Connection() {
  const [status, setStatus] = useState("Click to read the connection status.");

  const readStatus = async () => {
    try {
      const { state, database } = await client.fetchConnectionStatus();
      setStatus(`${state} (database: ${database})`);
    } catch {
      setStatus("Could not reach the Express server.");
    }
  };

  return (
    <div id="wd-lab6-connection" className="mb-6">
      <h3 className="text-xl font-semibold">MongoDB connection</h3>
      <button
        type="button"
        onClick={() => void readStatus()}
        className="my-2 rounded bg-blue-600 px-3 py-1 text-white"
      >
        Read connection status
      </button>
      <p>{status}</p>
    </div>
  );
}
