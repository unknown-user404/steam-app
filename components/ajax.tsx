'use client';
import { useState, useEffect } from 'react';

interface Game {
  id: number;
  appid: number;
  name: string;
  // 他のプロパティもここに追加
}

interface ProductData {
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
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      {apiData ? (
        <>
          <pre>{JSON.stringify(apiData, null, 2)}</pre>


        {/*
        */}
        <div>
        {apiData.product.response.games.map((item, index) => (
          <li key={index} className="mt-3">
          <div><h3 className="text-xl font-semibold">{item.name}</h3></div>
          <div>
          <img src={`https://cdn.cloudflare.steamstatic.com/steam/apps/${item.appid}/header.jpg?t=1665775722`} alt="Game" />
          </div>
          </li>
        ))}
          {apiData.product.response.game_count}
        </div>
        </>
      ) : (
        <div>No data to display</div>
      )}
    </div>
  );
};

export default AjaxTest;
