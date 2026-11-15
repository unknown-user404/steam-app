'use client';

import { useState } from 'react';

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: string;
  details?: unknown;
}

const GeminiTest = () => {
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleTest = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/getGemini');
      const data: GeminiResponse = await response.json();

      if (!response.ok) {
        const details = data.details === undefined ? '' : `: ${JSON.stringify(data.details)}`;
        throw new Error(`${data.error ?? 'Gemini API request failed'}${details}`);
      }

      const text = data.candidates
        ?.flatMap((candidate) => candidate.content?.parts?.map((part) => part.text ?? '') ?? [])
        .filter(Boolean)
        .join('\n');

      if (!text) {
        throw new Error('Gemini API returned no text')
      }

      setResult(text);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Gemini API request failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="w-full max-w-5xl rounded border p-4">
      <h2 className="mb-3 text-xl font-bold">Gemini APIテスト</h2>
      <button
        type="button"
        onClick={handleTest}
        disabled={isLoading}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? '確認中...' : 'Gemini APIを確認'}
      </button>
      {error && <p role="alert" className="mt-3 text-red-600">{error}</p>}
      {result && <p className="mt-3 whitespace-pre-wrap">{result}</p>}
    </section>
  );
};

export default GeminiTest;
