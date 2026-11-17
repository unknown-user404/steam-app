import { useState } from 'react';

const Input = () => {
  const [steamid, setSteamid] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // サーバーサイドにIDを送信する処理を実装する
    // 例えば、fetchやaxiosを使ってPOSTリクエストを送信するなど
  };

  return (
    <>
      <h1>サーバーサイドにIDを送信する</h1>
      <form onSubmit={handleSubmit}>
        <label>
          SteamIDを入力してください：
          <input type="text" value={steamid} onChange={(e) => setSteamid(e.target.value)} />
        </label>
        <button type="submit">送信</button>
      </form>
    </>
  );
};

export default Input;
