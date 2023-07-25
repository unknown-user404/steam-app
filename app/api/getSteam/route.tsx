import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')

  // ユーザーのゲーム所持情報を取得
  const ownedGamesResponse = await fetch(`http://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/?key=C22A3FF78BE6F7687CC6406BB268593C&steamid=${id}&format=json&include_appinfo=1`)
  const ownedGamesData = await ownedGamesResponse.json()
  const ownedGames = ownedGamesData.response.games

  // ユーザー自身の情報を取得
  const playerInfoResponse = await fetch(`http://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/?key=C22A3FF78BE6F7687CC6406BB268593C&steamids=${id}`)
  const playerInfoData = await playerInfoResponse.json()
  const playerInfo = playerInfoData.response.players[0]

  // レスポンスをクライアントに返す
  return NextResponse.json({
    user:playerInfoData,
    product:ownedGamesData 
  })
}
