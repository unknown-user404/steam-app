'use client';
import { useState, useEffect } from 'react';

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

//マウスホバー時の挙動
const handleMouseEnter = (e: any) => {
  // マウスが要素に入った時の処理
  e.currentTarget.children[1].style.height = 'auto';
  e.currentTarget.children[1].style.opacity = '1';
  e.currentTarget.children[1].style.transform = 'scaleY(1.1)';
  e.currentTarget.style.transform = 'scale(1.1)';
  e.currentTarget.style.zIndex = '10';
  e.currentTarget.style.border = '6px 6px 6px 0px rgba(0, 0, 0, 0.45)';
};

const handleMouseLeave = (e: any) => {
  // マウスが要素から離れた時の処理
  e.currentTarget.children[1].style.height = 'auto';
  e.currentTarget.children[1].style.opacity = '0';
  e.currentTarget.children[1].style.transform = 'scaleY(0)';
  e.currentTarget.style.transform = 'scale(1)';
  e.currentTarget.style.zIndex = '0';
  e.currentTarget.style.boxShadow = 'inherit';
};

const AjaxTest = () => {
  const [apiData, setApiData] = useState<ProductData | null>(null);
  const [inputUrl, setInputUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (event: any) => {
    event.preventDefault();
    setIsLoading(true);

    fetch("api/getMembers?id="+inputUrl)
      .then((response) => response.json())
      .then((data) => {
        setApiData(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('エラーです:', error);
        setIsLoading(false);
      });
  };

  // データがロードされる前はローディング中の表示を行う
  if (isLoading) {
    return <div>Loading...</div>;
  }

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
        />
        <button type="submit">Submit</button>
      </form>
    </div>


      {apiData ? (
        <>
        {/* */}
        {player ? (
          <h2>
            <img src={player.avatarmedium} alt="" />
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
          <div style={{ display: 'flex', flexWrap: 'wrap',alignItems:'baseline',}}>
          {games.map((item, index) => (
            <div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} key={index} className="tooltip" style={{ alignSelf: 'normal',position:'relative',transition:'500ms ease-in-out',    display: 'flex', flexWrap: 'wrap',width:'230px',margin:'5px 3px',backgroundColor:'#8b9ebb',color:'#ffffff' }}>
              <div className="test w-full" style={{}}>
              <img src={`https://cdn.cloudflare.steamstatic.com/steam/apps/${item.appid}/header.jpg?t=1665775722`} alt={item.name} />
              </div>
              <div className="w-full" style={{height: 'auto',
              position: 'absolute',
              top: '100%',
              zIndex: '0',
              backgroundColor: '#333',
              opacity:'0',
              transition:'500ms ease-in-out',
              transform:'scaleY(0)',
              transformOrigin: 'top',}}>
              <div style={{transition:'0',}}>
              <h3 className="text-xl font-bold" style={{height:'86px',}}>{item.name}</h3>
              <p className="font-semibold">プレイ時間</p>
              <p>{(item.playtime_forever / 60).toFixed(1)}時間</p>
              </div>
              </div>
            </div>
          ))}
        </div>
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
