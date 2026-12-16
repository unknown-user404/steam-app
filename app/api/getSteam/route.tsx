import { NextResponse } from "next/server";

// ajax.tsx から /api/getSteam に GET リクエストが届くと、Next.js がサーバーでこの関数を呼ぶ。
export async function GET(request: Request) {
  // 例として URL が /api/getSteam?id=123 なら、searchParams.get('id') で文字列 '123' が取れる。
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  // ブラウザから受け取るのは ID。Steam との通信に使う秘密のキーはサーバーの環境変数から読む。
  const apiKey = process.env.STEAM_API_KEY

  if (!apiKey) {
    return NextResponse.json({ error: 'STEAM_API_KEY is not configured' }, { status: 500 })
  }

  // 所持ゲームの取得では steamid を使う。include_appinfo を指定して、診断に必要なゲーム名も受け取る。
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

  // プロフィールの取得では引数名が複数形の steamids になり、1 人分でも players 配列で返る。
  const playerInfoUrl = new URL('https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/')
  playerInfoUrl.search = new URLSearchParams({ key: apiKey, steamids: id ?? '' }).toString()
  const playerInfoResponse = await fetch(playerInfoUrl)
  const playerInfoData = await playerInfoResponse.json()
  const playerInfo = playerInfoData.response.players[0]

  // 画面に返すのは Steam からの 2 つの応答全体。ajax.tsx の await response.json() で受け取る。
  // プロフィールは user.response.players[0]、所持ゲームは product.response.games に入っている。
  return NextResponse.json({
    user:playerInfoData,
    product:ownedGamesData 
  })
}
