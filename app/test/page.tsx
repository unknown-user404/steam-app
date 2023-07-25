"use client"
import React, { useState } from 'react';
import MembersList from './GetMembersList';
import Input from '../../components/Input.tsx';

const Test = () => {
  const [steamid, setSteamid] = useState('76561199206555953'); // Stateを使用してsteamidを管理

  const handleSubmit = (event) => {
    event.preventDefault();
    // steamidをMembersListに渡す
    // ここで何らかの処理を行う場合はここで行っても良い
  };


  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={steamid}
          onChange={(e) => setSteamid(e.target.value)}
          placeholder="Enter SteamID"
        />
        <button type="submit">Submit</button>
      </form>
      <MembersList steamid={steamid} />
    </>
  );
};

export default Test;
