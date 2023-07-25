"use client"

import { useState } from 'react';

const Index = () => {
  const [inputText, setInputText] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('api/logText', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText }),
      });

      if (response.ok) {
        console.log('テキストをサーバーサイドに送信しました');
      } else {
        console.error('サーバーサイドでエラーが発生しました');
      }
    } catch (error) {
      console.error('通信エラーが発生しました', error);
    }
  };

  return (
    <>
      <h1>テキストをサーバーサイドに送信する</h1>
      <form onSubmit={handleSubmit}>
        <label>
          テキストを入力してください：
          <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} />
        </label>
        <button type="submit">送信</button>
      </form>
    </>
  );
};

export default Index;
