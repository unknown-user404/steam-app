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
        <h2>
        <img src={apiData.user.response.players[0].avatarmedium} alt="Game" />
        {apiData.user.response.players[0].personaname}さんのゲーム</h2>
        <h2>持ってるげーむ数{apiData.product.response.game_count}</h2>

        <div style={{ display: 'flex', flexWrap: 'wrap',alignItems:'baseline',}}>
        {apiData.product.response.games.map((item, index) => (
          <div key={index} className="" style={{ width: '',display: 'flex', flexWrap: 'wrap',height:'250px',margin:'5px 3px',backgroundColor:'#8b9ebb',color:'#ffffff' }}>
          <div></div>
          <div style={{width:'230px'}}>
          <img style={{width:'230px',height:'107.5px'}} src={`https://cdn.cloudflare.steamstatic.com/steam/apps/${item.appid}/header.jpg?t=1665775722`} alt="Game" />
          <h3 className="text-xl font-bold" style={{height:'86px',}}>{item.name}</h3>
          <p className="font-semibold">プレイ時間</p>
          <p>{(item.playtime_forever / 60).toFixed(1)}時間</p>
          </div>
          </div>
        ))}
        </div>

          <pre>{JSON.stringify(apiData, null, 2)}</pre>

        </>
      ) : (
        <div>No data to display</div>
      )}
    </div>
  );
};

export default AjaxTest;
