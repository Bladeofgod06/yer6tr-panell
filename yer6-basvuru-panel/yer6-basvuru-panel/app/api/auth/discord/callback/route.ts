import { NextRequest, NextResponse } from 'next/server';
import { setUser } from '@/lib/session';

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code');
  if (!code) return NextResponse.redirect(new URL('/?error=no_code', req.url));

  const clientId = process.env.DISCORD_CLIENT_ID!;
  const clientSecret = process.env.DISCORD_CLIENT_SECRET!;
  const redirectUri = process.env.DISCORD_REDIRECT_URI!;
  const guildId = process.env.DISCORD_GUILD_ID!;
  const staffRoleIds = (process.env.DISCORD_STAFF_ROLE_IDS || '').split(',').map(x => x.trim()).filter(Boolean);

  const tokenRes = await fetch('https://discord.com/api/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, grant_type: 'authorization_code', code, redirect_uri: redirectUri })
  });
  if (!tokenRes.ok) return NextResponse.redirect(new URL('/?error=discord_token', req.url));
  const token = await tokenRes.json();

  const userRes = await fetch('https://discord.com/api/users/@me', { headers: { Authorization: `Bearer ${token.access_token}` } });
  const user = await userRes.json();

  let roles: string[] = [];
  if (guildId) {
    const memberRes = await fetch(`https://discord.com/api/users/@me/guilds/${guildId}/member`, { headers: { Authorization: `Bearer ${token.access_token}` } });
    if (memberRes.ok) {
      const member = await memberRes.json();
      roles = member.roles || [];
    }
  }

  const manualStaff = (process.env.MANUAL_STAFF_DISCORD_IDS || '').split(',').map(x => x.trim()).includes(user.id);
  const isStaff = manualStaff || roles.some(r => staffRoleIds.includes(r));

  setUser({ id: user.id, username: user.username, avatar: user.avatar, roles, isStaff });
  return NextResponse.redirect(new URL(isStaff ? '/admin' : '/', req.url));
}
