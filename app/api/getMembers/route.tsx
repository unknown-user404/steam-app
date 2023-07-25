import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  const res = await fetch(`http://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/?key=C22A3FF78BE6F7687CC6406BB268593C&steamid=${id}&format=json&include_appinfo=1`, {
    headers: {
      'Content-Type': 'application/json',
      'API-Key': process.env.DATA_API_KEY,
    },
  })
  const product = await res.json()

  return NextResponse.json({ product })
}
