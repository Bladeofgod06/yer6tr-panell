import { NextRequest, NextResponse } from 'next/server';
import { clearUser } from '@/lib/session';
export async function GET(req: NextRequest) { clearUser(); return NextResponse.redirect(new URL('/', req.url)); }
