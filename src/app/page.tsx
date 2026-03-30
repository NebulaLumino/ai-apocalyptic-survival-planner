"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <header className="mb-10">
          <h1 className="text-4xl font-bold text-orange-500 mb-2">
            ☢️ Apocalyptic Survival Planner
          </h1>
          <p className="text-gray-400">
            Generate apocalypse survival plans — event type analysis, resource needs assessment, group dynamics, and long-term rebuild strategy for post-apocalyptic worlds.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
              Apocalypse Scenario
            </label>
            <textarea
              id="prompt"
              rows={4}
              className="w-full bg-gray-900 border border-orange-900 text-gray-100 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none placeholder-gray-600"
              placeholder="e.g. A nuclear exchange has devastated the northern hemisphere. You have a small group of survivors in a rural farming community. Plan for the first year..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-orange-600 hover:bg-orange-500 disabled:bg-orange-900 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            {loading ? "Planning..." : "Plan Survival"}
          </button>
        </form>

        {error && (
          <div className="bg-red-950 border border-red-700 text-red-300 rounded-lg p-4 mb-6">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-gray-900 border border-orange-900 rounded-xl p-6">
            <div className="text-gray-200 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: output }} />
          </div>
        )}
      </div>
    </main>
  );
}
