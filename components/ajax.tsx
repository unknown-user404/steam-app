'use client';
import Image from 'next/image';
import GeminiTest, { requestGameDiagnosis } from './GeminiTest';
import type { GameDiagnosis } from './GeminiTest';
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
    <div>

    <div className="mb-10 text-center">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
          disabled={isLoading || isGeminiLoading}
        />
        <button type="submit" disabled={isLoading || isGeminiLoading}>
          {isLoading ? 'Steam情報を取得中...' : isGeminiLoading ? '診断中...' : 'Submit'}
        </button>
      </form>
    </div>

      {steamError && <p role="alert" className="mb-4 text-red-600">{steamError}</p>}

      {apiData ? (
        <>
        {/* */}
        {player ? (
          <h2>
            <Image src={player.avatarmedium} alt={`${player.personaname}のプロフィール画像`} width={64} height={64} />
            {player.personaname}さんのゲーム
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
          <div style={{ display: 'flex', flexWrap: 'wrap',alignItems:'baseline',}}>
          {games.map((item) => {
            const isOpen = openGameId === item.appid;

            return (
            <div
              key={item.appid}
              className="tooltip"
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
              style={{
                alignSelf: 'normal',
                position: 'relative',
                transition: '500ms ease-in-out',
                display: 'flex',
                flexWrap: 'wrap',
                width: '230px',
                margin: '5px 3px',
                backgroundColor: '#8b9ebb',
                color: '#ffffff',
                transform: isOpen ? 'scale(1.1)' : 'scale(1)',
                zIndex: isOpen ? 10 : 0
              }}
            >
              <div className="test relative w-full" style={{ aspectRatio: '460 / 215' }}>
              <Image
                src={`https://cdn.cloudflare.steamstatic.com/steam/apps/${item.appid}/header.jpg?t=1665775722`}
                alt={item.name}
                fill
                sizes="230px"
                className="object-contain"
              />
              </div>
              <div className="" style={{height: 'auto',
              position: 'absolute',
              width: '230px',
              top: '100%',
              zIndex: isOpen ? 10 : 0,
              backgroundColor: '#333',
              opacity: isOpen ? '1' : '0',
              transition:'500ms ease-in-out',
              transform: isOpen ? 'scaleY(1.1)' : 'scaleY(0)',
              transformOrigin: 'top',}}>
              <div style={{transition:'0',}}>
              <h3 className="text-xl font-bold" style={{height:'86px',}}>{item.name}</h3>
              <p className="font-semibold">プレイ時間</p>
              <p>{(item.playtime_forever / 60).toFixed(1)}時間</p>
              </div>
              </div>
            </div>
          );
        })}
        </div>
        </>
        )}

          <pre>{JSON.stringify(apiData, null, 2)}</pre>

        </>
      ) : (
        <div>No data to display</div>
      )}
    </div>
  );
};

export default AjaxTest;
