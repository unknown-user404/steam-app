'use client';
import Image from 'next/image';
import GeminiTest, { requestGameDiagnosis } from './GeminiTest';
import type { GameDiagnosis } from './GeminiTest';
import LoadingAnimation from './LoadingAnimation';
import { useState } from 'react';

interface Game {
  id: number;
  appid: number;
  name: string;
  playtime_forever:number;
  rtime_last_played:number;
}

// /api/getSteam が返す JSON の形。user にプロフィール、product に所持ゲームの取得結果が入る。
interface ProductData {
  user:any;
  product:{
  response: {
    games: Game[];
    game_count:any;
  };
  }
}

// 初回は下の return で入力フォームを表示する。handleSubmit は送信時にだけ動く。
// 処理を追う順番は <form> → handleSubmit → setApiData・setDiagnosis → 更新後の画面。
const AjaxTest = () => {
  // useState が返すのは「今の値」と「次の表示で使う値を指定する関数」の組。
  // apiData は最初は null（未取得）。setApiData(data) を呼ぶと、React が新しい値で AjaxTest を再実行する。
  const [apiData, setApiData] = useState<ProductData | null>(null);
  const [inputUrl, setInputUrl] = useState('');
  // Steam の取得と Gemini の診断を別々に管理すると、今どちらを待っているか表示できる。
  const [isLoading, setIsLoading] = useState(false);
  const [isGeminiLoading, setIsGeminiLoading] = useState(false);
  const [diagnosis, setDiagnosis] = useState<GameDiagnosis | null>(null);
  const [geminiError, setGeminiError] = useState<string | null>(null);
  const [steamError, setSteamError] = useState<string | null>(null);
  // 開いているカードの ID を 1 つだけ覚える。null ならすべて閉じている。
  const [openGameId, setOpenGameId] = useState<number | null>(null);

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    // フォーム送信によるページ遷移を止め、前回の検索結果やエラーを消してから通信する。
    event.preventDefault();
    setIsLoading(true);
    setApiData(null);
    setDiagnosis(null);
    setGeminiError(null);
    setSteamError(null);

    try {
      // ① ブラウザから自分のアプリへ送信する。入力値は URL の「?id=」の後ろに入る。
      // fetch は method を省略すると GET になるので、app/api/getSteam/route.tsx の GET が受け取る。
      const response = await fetch(`/api/getSteam?id=${encodeURIComponent(inputUrl)}`);
      // fetch は 404 や 500 でも応答を返すので、ここでエラーにして外側の catch に渡す。
      if (!response.ok) {
        throw new Error(`Steam情報の取得に失敗しました (${response.status})`);
      }

      // await の間はこの関数の続きが待機し、画面は「取得中」を表示できる。
      // response.json() で応答の本文を読み、user と product を持つオブジェクトに変換する。
      const data: ProductData = await response.json();
      // ProductData は TypeScript 用の型。実際に games が配列かどうかは Array.isArray で確認する。
      const games = data.product?.response?.games;
      if (!Array.isArray(games)) {
        throw new Error('ゲーム情報を取得できませんでした。プロフィールの公開設定を確認してください。');
      }

      // ② setApiData は次の描画で使う値を指定する。今の apiData は変わらないので、診断には games を直接渡す。
      setApiData(data);
      setIsLoading(false);

      // ③ 一覧が空なら診断は省く。1 本以上あれば GeminiTest.tsx の requestGameDiagnosis を呼ぶ。
      if (games.length > 0) {
        setIsGeminiLoading(true);
        try {
          // 診断結果を受け取ると、次の描画で下の <GeminiTest> に新しい diagnosis が渡る。
          setDiagnosis(await requestGameDiagnosis(games));
        } catch (error) {
          // 内側の catch は診断の失敗だけを扱う。apiData はそのままなので、ゲーム一覧は残る。
          setGeminiError(error instanceof Error ? error.message : 'Gemini API request failed');
        } finally {
          // finally は成功・失敗のどちらでも実行される。ここで「診断中」の表示を解除する。
          setIsGeminiLoading(false);
        }
      }
    } catch (error) {
      // Steam の取得や一覧の確認に失敗するとここに移る。診断は始まらず、フォームの下にエラーが出る。
      setSteamError(error instanceof Error ? error.message : 'Steam API request failed');
    } finally {
      // Steam の取得に失敗して ② まで進めなかった場合も、「取得中」のままにしない。
      setIsLoading(false);
    }
  };

  // ここは送信処理の外側。描画のたびに apiData から player と games を取り出す。
  // 初回は apiData が null なので、?. はそこで読み取りを止めて undefined を返す。
  const player = apiData?.user?.response?.players?.[0];
  const games = apiData?.product?.response?.games;

  return (
    <div className="w-full min-w-0">
      <LoadingAnimation
        stage={isLoading ? 'steam' : isGeminiLoading ? 'gemini' : null}
      />

    <div className="mb-8 text-center sm:mb-10">
      {/* inputUrl に入るのは入力した Steam ID。onChange で更新し、送信ボタンや Enter で handleSubmit に進む。 */}
      <form onSubmit={handleSubmit} className="mx-auto flex w-full max-w-xl flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
          disabled={isLoading || isGeminiLoading}
          aria-label="Steam ID"
          className="min-w-0 flex-1 rounded border border-slate-400 bg-white px-3 py-2"
        />
        <button
          type="submit"
          disabled={isLoading || isGeminiLoading}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 font-semibold text-white shadow-md transition duration-200 hover:bg-blue-800 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-400 disabled:shadow-none sm:w-auto"
        >
          {(isLoading || isGeminiLoading) && (
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
            />
          )}
          {isLoading ? 'Steam情報を取得中...' : isGeminiLoading ? '診断中...' : 'ゲーム情報を取得'}
        </button>
      </form>
    </div>

      {steamError && <p role="alert" className="mb-4 text-red-600">{steamError}</p>}

      {/* apiData があれば結果を表示する。初回や取得失敗時は末尾の「No data to display」が表示される。 */}
      {apiData ? (
        <>
        {/* players が空でも、ゲーム一覧を受け取れていれば、名前の代わりにメッセージを出して一覧を表示する。 */}
        {player ? (
          <h2 className="mb-5 flex flex-wrap items-center justify-center gap-3 text-center text-xl font-semibold sm:text-2xl">
            <Image
              src={player.avatarmedium}
              alt={`${player.personaname}のプロフィール画像`}
              width={64}
              height={64}
              className="h-12 w-12 shrink-0 rounded-full sm:h-16 sm:w-16"
            />
            <span className="break-all">{player.personaname}さんのゲーム</span>
          </h2>
        ) : (
          <p>ユーザー情報を取得できませんでした。</p>
        )}

        {games === undefined ? (
          <p>ゲーム情報を取得できませんでした。</p>
        ) : games.length === 0 ? (
          <p>表示できるゲームはありません。</p>
        ) : (
          <>
          {/* AjaxTest から子の GeminiTest へ渡す値を props と呼ぶ。ここでは診断結果・エラー・診断中かどうかを渡す。 */}
          <GeminiTest diagnosis={diagnosis} error={geminiError} isLoading={isGeminiLoading} />
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {/* map でゲームごとにカードを作る。key に appid を使うと、並び順が変わっても React が同じカードを識別できる。 */}
          {games.map((item) => {
            // openGameId と一致するカードだけ詳細を開く。マウスは出入りで、タッチや Enter・スペースは押すたびに切り替える。
            const isOpen = openGameId === item.appid;

            return (
            <div
              key={item.appid}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') setOpenGameId(item.appid);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType !== 'touch') {
                  // current は更新時点の ID。すでに別のカードが開いていれば、そのままにする。
                  setOpenGameId((current) => current === item.appid ? null : current);
                }
              }}
              onPointerUp={(event) => {
                if (event.pointerType === 'touch') {
                  setOpenGameId((current) => current === item.appid ? null : item.appid);
                }
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setOpenGameId((current) => current === item.appid ? null : item.appid);
                }
              }}
              className={`group relative isolate w-full min-w-0 text-white ${isOpen ? 'z-20' : 'z-0'}`}
            >
              <div className="relative z-10 aspect-[460/215] w-full overflow-hidden rounded-xl shadow-md ring-1 ring-black/10">
                <Image
                  src={`https://cdn.cloudflare.steamstatic.com/steam/apps/${item.appid}/header.jpg?t=1665775722`}
                  alt={item.name}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, (max-width: 1279px) 33vw, 25vw"
                  className="object-cover transition-[filter] duration-300 group-hover:brightness-90"
                />
              </div>
              <div className={`absolute left-0 top-[calc(100%-0.75rem)] z-0 grid w-full overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${isOpen ? 'pointer-events-auto grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0'}`}>
                <div className="min-h-0 overflow-hidden">
                  <div className="game-detail-panel">
                    <div className="game-detail-panel__accent" />
                    <h3 className="game-detail-panel__title">{item.name}</h3>
                    <div className="game-detail-panel__stats">
                      <p className="game-detail-panel__label">プレイ時間</p>
                      <p className="game-detail-panel__value">
                        {/* Steam のプレイ時間は分単位。60 で割り、小数第 1 位までの時間で表示する。 */}
                        {(item.playtime_forever / 60).toFixed(1)}
                        <span className="game-detail-panel__unit">時間</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        </div>
        </>
        )}

          {/* 画面の値が JSON のどこから来たか、/api/getSteam の応答と見比べられる。 */}
          <pre className="mt-6 max-h-96 w-full overflow-auto whitespace-pre-wrap break-all rounded bg-slate-100 p-3 text-xs text-slate-900 sm:text-sm">
            {JSON.stringify(apiData, null, 2)}
          </pre>

        </>
      ) : (
        <div className="text-center text-lg font-medium text-slate-700">No data to display</div>
      )}
    </div>
  );
};

export default AjaxTest;
