import React from 'react';

type Member = {
  id: number;
  name: string;
  email: string;
};

// getMembers関数にsteamidを引数として追加
const getMembers = async (steamid: string) => {
  const response = await fetch(`http://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/?key=C22A3FF78BE6F7687CC6406BB268593C&steamid=${steamid}&format=json&include_appinfo=1`);
  const members: Member[] = await response.json();
  return members;
};

interface MembersListProps {
  steamid: string; // steamidのpropsを定義
}

const MembersList: React.FC<MembersListProps> = async (props) => {
  const { steamid } = props; // propsからsteamidを取得
  const members = await getMembers(steamid); // steamidをgetMembers関数に渡す
  return (
    <>
      <h1>steamユーザーのゲーム</h1>
      <ul>
        {members && members.response.games.map((member) =>
          <li key={member.id}>
            <div>{member.name}</div>
            <div><img src={`https://cdn.cloudflare.steamstatic.com/steam/apps/${member.appid}/header.jpg?t=1665775722`} alt="Game" /></div>
          </li>
        )}
      </ul>
    </>
  );
};

export default MembersList;
