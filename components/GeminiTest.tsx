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

const sampleMetrics = [
  { label: 'プレイ集中度', value: 72, color: '#0ea5e9' },
  { label: 'ジャンルの探索度', value: 58, color: '#8b5cf6' },
  { label: 'やり込み度', value: 84, color: '#f59e0b' }
];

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
      <section aria-labelledby="sample-metrics-heading" className="mb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <h3 id="sample-metrics-heading" className="text-lg font-semibold">プレイ傾向スコア</h3>
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900">
            仮データ
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {sampleMetrics.map((metric) => (
            <article key={metric.label} className="rounded-lg border border-slate-200 bg-white p-3 text-slate-900">
              <h4 className="text-center font-semibold">{metric.label}</h4>
              <div
                role="img"
                aria-label={`${metric.label}: ${metric.value}%（仮データ）`}
                className="relative h-40 w-full"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart aria-hidden="true">
                    <Pie
                      data={[{ value: metric.value }, { value: 100 - metric.value }]}
                      dataKey="value"
                      cx="50%"
                      cy="50%"
                      innerRadius="72%"
                      outerRadius="92%"
                      startAngle={90}
                      endAngle={-270}
                      stroke="none"
                    >
                      <Cell fill={metric.color} />
                      <Cell fill="#e2e8f0" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold tabular-nums">{metric.value}%</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-2 text-sm text-slate-500">
          表示確認用の固定値です。実際の診断結果とは連動していません。
        </p>
      </section>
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
