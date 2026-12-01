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
    <section className="mx-auto w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-xl shadow-slate-900/5">
      <header className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-gradient-to-r from-slate-50 via-white to-blue-50 px-4 py-5 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">Player insights</p>
          <h2 className="text-xl font-bold sm:text-2xl">ゲーム診断</h2>
          <p className="mt-1 text-sm text-slate-600">プレイデータから見える、あなたのゲームスタイル</p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-blue-800 shadow-sm">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-blue-500" />
          Gemini AI 分析
        </span>
      </header>

      {isLoading && (
        <div role="status" className="flex items-center gap-3 px-4 py-8 text-sm text-slate-600 sm:px-6">
          <span aria-hidden="true" className="h-5 w-5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-700" />
          Geminiがプレイ傾向を分析しています...
        </div>
      )}
      {error && (
        <p role="alert" className="m-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 sm:m-6">
          {error}
        </p>
      )}
      {diagnosis && (
        <div className="space-y-6 p-4 sm:space-y-8 sm:p-6">
          <section aria-labelledby="play-style-scores-heading">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">01 / Play style</p>
                <h3 id="play-style-scores-heading" className="text-lg font-bold sm:text-xl">プレイ傾向スコア</h3>
                <p className="mt-1 text-sm text-slate-500">
                  スコアは傾向の強さの目安です。3項目の合計は100%になりません。
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                ゲーム名・プレイ時間から推定
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {diagnosis.playStyleScores.map((score, index) => {
                const color = scoreColors[index % scoreColors.length];

                return (
                  <article key={`${score.title}-${index}`} className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 shadow-sm sm:p-4">
                    <h4 className="min-h-12 text-center text-sm font-bold sm:text-base">{score.title}</h4>
                    <div
                      role="img"
                      aria-label={`${score.title}: ${score.percentage}%`}
                      className="relative h-36 w-full"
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
                        <span className="text-2xl font-extrabold tabular-nums" style={{ color }}>{score.percentage}%</span>
                      </div>
                    </div>
                    <p className="mt-1 min-h-12 text-sm leading-relaxed text-slate-600">{score.description}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="observed-trends-heading">
            <div className="mb-3">
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-violet-700">02 / Highlights</p>
              <h3 id="observed-trends-heading" className="text-lg font-bold">観察できる傾向</h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {diagnosis.observedTrends.map((trend, index) => (
                <article key={`${trend.title}-${index}`} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-xs font-bold text-violet-800">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h4 className="font-bold">{trend.title}</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">{trend.description}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="grid gap-4 md:grid-cols-2">
            <section aria-labelledby="evidence-heading" className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">03 / Evidence</p>
              <h3 id="evidence-heading" className="mb-3 text-lg font-bold">診断の根拠</h3>
              <ul className="space-y-3">
                {diagnosis.evidence.map((item, index) => (
                  <li key={index} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="recommendations-heading" className="rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">04 / Next quest</p>
              <h3 id="recommendations-heading" className="mb-3 text-lg font-bold">次に試したい遊び方</h3>
              <ul className="space-y-3">
                {diagnosis.recommendations.map((item, index) => (
                  <li key={index} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                    <span aria-hidden="true" className="font-bold text-blue-600">›</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      )}
    </section>
  );
};

export default GeminiTest;
