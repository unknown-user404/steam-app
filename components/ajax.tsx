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
  // 他のプロパティもここに追加
}

interface ProductData {
  user:any;
  product:{
  response: {
    games: Game[];
    game_count:any;
    // 他のプロパティもここに追加
  };
  }
  // 他のプロパティもここに追加
}

const AjaxTest = () => {
  const [apiData, setApiData] = useState<ProductData | null>(null);
  const [inputUrl, setInputUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGeminiLoading, setIsGeminiLoading] = useState(false);
  const [diagnosis, setDiagnosis] = useState<GameDiagnosis | null>(null);
  const [geminiError, setGeminiError] = useState<string | null>(null);
  const [steamError, setSteamError] = useState<string | null>(null);
  const [openGameId, setOpenGameId] = useState<number | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setApiData(null);
    setDiagnosis(null);
    setGeminiError(null);
    setSteamError(null);

    try {
      const response = await fetch(`/api/getSteam?id=${encodeURIComponent(inputUrl)}`);
      if (!response.ok) {
        throw new Error(`Steam情報の取得に失敗しました (${response.status})`);
      }

      const data: ProductData = await response.json();
      const games = data.product?.response?.games;
      if (!Array.isArray(games)) {
        throw new Error('ゲーム情報を取得できませんでした。プロフィールの公開設定を確認してください。');
      }

      setApiData(data);
      setIsLoading(false);

      if (games.length > 0) {
        setIsGeminiLoading(true);
        try {
          setDiagnosis(await requestGameDiagnosis(games));
        } catch (error) {
          setGeminiError(error instanceof Error ? error.message : 'Gemini API request failed');
        } finally {
          setIsGeminiLoading(false);
        }
      }
    } catch (error) {
      setSteamError(error instanceof Error ? error.message : 'Steam API request failed');
    } finally {
      setIsLoading(false);
    }
  };

  // データがロードされた後の表示
  const player = apiData?.user?.response?.players?.[0];
  const games = apiData?.product?.response?.games;

  return (
    <div className="w-full min-w-0">
      <LoadingAnimation
        stage={isLoading ? 'steam' : isGeminiLoading ? 'gemini' : null}
      />

    <div className="mb-8 text-center sm:mb-10">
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

      {apiData ? (
        <>
        {/* */}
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
          <GeminiTest diagnosis={diagnosis} error={geminiError} isLoading={isGeminiLoading} />
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {games.map((item) => {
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
                  <div className="rounded-b-xl border border-t-0 border-slate-700/80 bg-slate-950/95 px-4 pb-4 pt-5 shadow-xl backdrop-blur">
                    <div className="mb-2 h-0.5 w-10 rounded-full bg-sky-400" />
                    <h3 className="mb-3 min-h-14 break-words text-lg font-bold leading-snug sm:text-xl">{item.name}</h3>
                    <div className="flex items-center justify-between border-t border-white/10 pt-3">
                      <p className="text-xs font-medium tracking-wide text-slate-400">プレイ時間</p>
                      <p className="font-semibold tabular-nums text-slate-100">
                        {(item.playtime_forever / 60).toFixed(1)}
                        <span className="ml-1 text-xs font-medium text-slate-400">時間</span>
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

          <pre className="mt-6 max-h-96 w-full overflow-auto whitespace-pre-wrap break-all rounded bg-slate-100 p-3 text-xs text-slate-900 sm:text-sm">
            {JSON.stringify(apiData, null, 2)}
          </pre>

        </>
      ) : (
        <div>No data to display</div>
      )}
    </div>
  );
};

export default AjaxTest;
