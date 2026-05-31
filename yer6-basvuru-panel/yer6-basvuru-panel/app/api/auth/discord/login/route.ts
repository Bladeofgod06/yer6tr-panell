import { NextResponse } from 'next/server';

export async function GET() {
  const clientId = process.env.DISCORD_CLIENT_ID;
  const redirect = process.env.DISCORD_REDIRECT_URI;
  if (!clientId || !redirect) return NextResponse.json({ error: 'Discord OAuth env eksik.' }, { status: 500 });
  const params = new URLSearchParams({ client_id: clientId, redirect_uri: redirect, response_type: 'code', scope: 'identify guilds.members.read' });
  return NextResponse.redirect(`https://discord.com/oauth2/authorize?${params.toString()}`);
}
