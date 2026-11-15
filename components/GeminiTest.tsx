'use client';

interface GeminiResponse {
  diagnosis?: string;
  error?: string;
  details?: unknown;
}

interface GameForDiagnosis {
  appid: number;
  name: string;
  playtime_forever: number;
}

interface GeminiTestProps {
  diagnosis: string | null;
  error: string | null;
  isLoading: boolean;
}

export async function requestGameDiagnosis(games: GameForDiagnosis[]): Promise<string> {
  const topGames = [...games]
    .sort((a, b) => b.playtime_forever - a.playtime_forever)
    .slice(0, 50);
  const response = await fetch('/api/getGemini', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ games: topGames, totalGameCount: games.length })
  });
  const data: GeminiResponse = await response.json();

  if (!response.ok) {
    const details = data.details === undefined ? '' : `: ${JSON.stringify(data.details)}`;
    throw new Error(`${data.error ?? 'Gemini API request failed'}${details}`);
  }

  if (!data.diagnosis) {
    throw new Error('Gemini API returned no diagnosis');
  }

  return data.diagnosis;
}

const GeminiTest = ({ diagnosis, error, isLoading }: GeminiTestProps) => {

  return (
    <section className="w-full max-w-5xl rounded border p-4">
      <h2 className="mb-3 text-xl font-bold">ゲーム診断</h2>
      {isLoading && <p>Geminiでゲーム傾向を診断中...</p>}
      {error && <p role="alert" className="mt-3 text-red-600">{error}</p>}
      {diagnosis && <p className="mt-3 whitespace-pre-wrap">{diagnosis}</p>}
    </section>
  );
};

export default GeminiTest;
