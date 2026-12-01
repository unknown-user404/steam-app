'use client';

import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';

interface GeminiResponse {
  diagnosis?: GameDiagnosis;
  error?: string;
  details?: unknown;
}

export interface GameTrend {
  title: string;
  description: string;
}

export interface PlayStyleScore {
  title: string;
  description: string;
  percentage: number;
}

export interface GameDiagnosis {
  playStyleScores: PlayStyleScore[];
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

const scoreColors = ['#0ea5e9', '#8b5cf6', '#f59e0b'];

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
          <section aria-labelledby="play-style-scores-heading">
            <h3 id="play-style-scores-heading" className="mb-1 text-lg font-semibold">プレイ傾向スコア</h3>
            <p className="mb-3 text-sm text-slate-500">
              ゲーム名とプレイ時間からGeminiが推定した傾向の強さです。3項目の合計は100%になりません。
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {diagnosis.playStyleScores.map((score, index) => {
                const color = scoreColors[index % scoreColors.length];

                return (
                  <article key={`${score.title}-${index}`} className="rounded-lg border border-slate-200 bg-white p-3 text-slate-900">
                    <h4 className="min-h-12 text-center font-semibold">{score.title}</h4>
                    <div
                      role="img"
                      aria-label={`${score.title}: ${score.percentage}%`}
                      className="relative h-40 w-full"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart aria-hidden="true">
                          <Pie
                            data={[{ value: score.percentage }, { value: 100 - score.percentage }]}
                            dataKey="value"
                            cx="50%"
                            cy="50%"
                            innerRadius="72%"
                            outerRadius="92%"
                            startAngle={90}
                            endAngle={-270}
                            stroke="none"
                          >
                            <Cell fill={color} />
                            <Cell fill="#e2e8f0" />
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold tabular-nums">{score.percentage}%</span>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">{score.description}</p>
                  </article>
                );
              })}
            </div>
          </section>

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
