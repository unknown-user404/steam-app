import { NextResponse } from "next/server";

// この関数の URL は /api/getMembers。トップページの ajax.tsx は同様の処理を行う /api/getSteam を呼ぶ。
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  const apiKey = process.env.STEAM_API_KEY

  if (!apiKey) {
    return NextResponse.json({ error: 'STEAM_API_KEY is not configured' }, { status: 500 })
  }

  // ユーザーのゲーム所持情報を取得
  const ownedGamesUrl = new URL('https://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/')
  ownedGamesUrl.search = new URLSearchParams({
    key: apiKey,
    steamid: id ?? '',
    format: 'json',
    include_appinfo: '1'
  }).toString()
  const ownedGamesResponse = await fetch(ownedGamesUrl)
  const ownedGamesData = await ownedGamesResponse.json()
  const ownedGames = ownedGamesData.response.games

  // ユーザー自身の情報を取得
  const playerInfoUrl = new URL('https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/')
  playerInfoUrl.search = new URLSearchParams({ key: apiKey, steamids: id ?? '' }).toString()
  const playerInfoResponse = await fetch(playerInfoUrl)
  const playerInfoData = await playerInfoResponse.json()

  // レスポンスをクライアントに返す
  return NextResponse.json({
    user:playerInfoData,
    product:ownedGamesData
  })
}
