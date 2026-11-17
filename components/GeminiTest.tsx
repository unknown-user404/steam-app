'use client';

interface GeminiResponse {
  diagnosis?: GameDiagnosis;
  error?: string;
  details?: unknown;
}

export interface GameTrend {
  title: string;
  description: string;
}

export interface GameDiagnosis {
  observedTrends: GameTrend[];
  evidence: string[];
  recommendations: string[];
}

interface GameForDiagnosis {
  appid: number;
  name: string;
  playtime_forever: number;
}

interface GeminiTestProps {
  diagnosis: GameDiagnosis | null;
  error: string | null;
  isLoading: boolean;
}

export async function requestGameDiagnosis(games: GameForDiagnosis[]): Promise<GameDiagnosis> {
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
    <section className="mx-auto w-full min-w-0 rounded border p-3 sm:p-4">
      <h2 className="mb-3 text-xl font-bold">ゲーム診断</h2>
      {isLoading && <p>Geminiでゲーム傾向を診断中...</p>}
      {error && <p role="alert" className="mt-3 text-red-600">{error}</p>}
      {diagnosis && (
        <div className="mt-4 space-y-6">
          <section>
            <h3 className="mb-3 text-lg font-semibold">1. 観察できる傾向</h3>
            <div className="grid gap-3 md:grid-cols-2">
              {diagnosis.observedTrends.map((trend, index) => (
                <article key={`${trend.title}-${index}`} className="rounded bg-slate-100 p-4 text-slate-900">
                  <h4 className="mb-2 font-bold">{trend.title}</h4>
                  <p>{trend.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <h3 className="mb-2 text-lg font-semibold">2. 具体的な根拠</h3>
            <ul className="list-disc space-y-1 pl-6">
              {diagnosis.evidence.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
          </section>

          <section>
            <h3 className="mb-2 text-lg font-semibold">3. おすすめの遊び方</h3>
            <ul className="list-disc space-y-1 pl-6">
              {diagnosis.recommendations.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
          </section>
        </div>
      )}
    </section>
  );
};

export default GeminiTest;
