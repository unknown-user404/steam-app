'use client';

import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';

// 成功時には diagnosis、失敗時には error などが入る。項目名の後ろの ? は、その項目がない場合もあるという意味。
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

export type RecommendationCategory = 'sale' | 'popular' | 'new';

export interface RecommendedGame {
  appid: number;
  name: string;
  categories: RecommendationCategory[];
  discountPercent: number | null;
  reason: string;
}

// 画面が受け取る診断結果。recommendations は遊び方の提案、recommendedGames は具体的なゲームの一覧。
export interface GameDiagnosis {
  playStyleScores: PlayStyleScore[];
  observedTrends: GameTrend[];
  evidence: string[];
  recommendations: string[];
  recommendedGames: RecommendedGame[];
  recommendationError: string | null;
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
const recommendationCategoryLabels: Record<RecommendationCategory, string> = {
  sale: 'セール中',
  popular: '売上上位',
  new: '新作'
};

// ajax.tsx の handleSubmit が呼ぶ通信関数。下の GeminiTest は結果を表示するコンポーネント。
export async function requestGameDiagnosis(games: GameForDiagnosis[]): Promise<GameDiagnosis> {
  // [...games] で一覧をコピーし、プレイ時間が長い順に並べる。元の一覧の表示順は変わらない。
  const topGames = [...games]
    .sort((a, b) => b.playtime_forever - a.playtime_forever)
    .slice(0, 50);
  // 例として 80 本所持していれば、上位 50 本の詳細・総数 80・全 80 本の ID を送る。
  // 受け取り先は app/api/getGemini/route.tsx の POST。残り 30 本もおすすめから除くために全 ID が必要。
  const response = await fetch('/api/getGemini', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      games: topGames,
      totalGameCount: games.length,
      ownedAppIds: games.map((game) => game.appid)
    })
  });
  const data: GeminiResponse = await response.json();

  // HTTP エラーのときも、成功したのに診断がないときも、throw で handleSubmit の内側の catch に移る。
  if (!response.ok) {
    const details = data.details === undefined ? '' : `: ${JSON.stringify(data.details)}`;
    throw new Error(`${data.error ?? 'Gemini API request failed'}${details}`);
  }

  if (!data.diagnosis) {
    throw new Error('Gemini API returned no diagnosis');
  }

  // 応答の中から診断結果を取り出す。この戻り値が ajax.tsx の setDiagnosis に渡る。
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

      {/* 例えば isLoading が true の間だけ「分析しています」を表示する。結果が届くと下の diagnosis の部分が表示される。 */}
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
                          {/* 1 つの傾向につき円を 1 つ描く。例えば 75% なら、色付きの 75 と灰色の 25 で 1 周になる。 */}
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

          <section aria-labelledby="steam-recommendations-heading" className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
            <div className="mb-4">
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-orange-700">05 / Steam picks</p>
              <h3 id="steam-recommendations-heading" className="text-lg font-bold">あなたにおすすめのゲーム</h3>
              <p className="mt-1 text-sm text-slate-600">
                プレイ傾向に合わせて、Steamのセール・売上上位・新作から選びました。
                ウィジェットでストア情報を確認できます。
              </p>
            </div>
            {/* 診断に成功しても、おすすめの選出だけ失敗することがある。その場合はこの欄に理由を表示する。 */}
            {diagnosis.recommendationError && (
              <p role="status" className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
                {diagnosis.recommendationError}
              </p>
            )}
            {diagnosis.recommendedGames.length > 0 && (
              <div className="space-y-3">
                {diagnosis.recommendedGames.map((game, index) => (
                  <article key={game.appid} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
                    <div className="min-w-0">
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                        PICK {String(index + 1).padStart(2, '0')}
                      </p>
                      <h4 className="text-base font-bold">{game.name}</h4>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {game.categories.map((category) => (
                          <span key={category} className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
                            {recommendationCategoryLabels[category]}
                          </span>
                        ))}
                        {game.discountPercent !== null && (
                          <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
                            {game.discountPercent}% OFF
                          </span>
                        )}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">{game.reason}</p>
                    </div>
                    {/* 横幅が狭い画面ではリンクを表示し、Tailwind の md 以上では埋め込みウィジェットに切り替える。 */}
                    <a
                      href={`https://store.steampowered.com/app/${game.appid}/?l=japanese&cc=jp`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-10 items-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800 md:hidden"
                    >
                      Steamストアで詳しく見る
                    </a>
                    <iframe
                      title={`${game.name} のSteamウィジェット`}
                      src={`https://store.steampowered.com/widget/${game.appid}/?l=japanese&cc=jp`}
                      loading="lazy"
                      className="mt-4 hidden h-[190px] w-full rounded-lg border-0 md:block"
                    />
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </section>
  );
};

export default GeminiTest;
