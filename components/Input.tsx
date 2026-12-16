import { useState } from 'react';

// この Input はトップページでは未使用。実際に Steam ID を送信するフォームは ajax.tsx にある。
const Input = () => {
  const [steamid, setSteamid] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    // この例ではフォーム送信によるページの再読み込みを止めるところまで。API 通信は行わない。
    e.preventDefault();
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
