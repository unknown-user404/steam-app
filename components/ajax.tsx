'use client';
import { useState, useEffect } from 'react';

const AjaxTest = () => {
  const [apiData, setApiData] = useState(null);
  const [inputUrl, setInputUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (event: any) => {
    event.preventDefault();
    setIsLoading(true);

    fetch(inputUrl)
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
        <pre>{JSON.stringify(apiData, null, 2)}</pre>
      ) : (
        <div>No data to display</div>
      )}
    </div>
  );
};

export default AjaxTest;
