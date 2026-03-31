"use client";

import { useState } from "react";

const SYSTEM_PROMPT = `You are a book title and cover concept specialist. Generate compelling book title options across different styles (evocative, descriptive, series-ready, one-word, two-word, phrase) and cover concept directions with visual mood notes (color palette, imagery, typography style, atmosphere). Match to the genre, theme, and target audience provided.`;

export default function BookTitlePage() {
  const [genre, setGenre] = useState("");
  const [theme, setTheme] = useState("");
  const [audience, setAudience] = useState("");
  const [additional, setAdditional] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!genre && !theme) {
      setError("Please fill in the genre and theme.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Genre: ${genre}\nTheme: ${theme}\nTarget Audience: ${audience}\nAdditional Notes: ${additional}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="mb-8">
          <h1
            className="text-4xl font-bold mb-2"
            style={{ color: "hsl(330, 70%, 55%)" }}
          >
            Book Title Generator & Cover Concept Designer
          </h1>
          <p className="text-gray-400">
            Generate title options and cover concept directions with visual mood notes for your book.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Genre
            </label>
            <input
              type="text"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              placeholder="e.g., Psychological Thriller, Epic Fantasy, Contemporary Romance"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Theme
            </label>
            <input
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="e.g., Loss and redemption, forbidden love, the cost of ambition"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Target Audience
            </label>
            <input
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="e.g., Women 25-45, YA readers, Mystery enthusiasts"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Additional Notes
            </label>
            <textarea
              value={additional}
              onChange={(e) => setAdditional(e.target.value)}
              placeholder="Any title ideas you already like, series naming conventions, tone, or specific cover imagery you want to avoid..."
              rows={2}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 transition-colors resize-none"
            />
          </div>
          {error && (
            <p className="text-sm" style={{ color: "hsl(330, 70%, 55%)" }}>{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "hsl(330, 70%, 55%)" }}
          >
            {loading ? "Generating Titles..." : "Generate Titles & Cover Concepts"}
          </button>
        </form>

        {output && (
          <div className="mt-8">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">
                {output}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
