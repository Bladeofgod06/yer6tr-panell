import { NextResponse } from 'next/server';
import { getUser } from '@/lib/session';
export async function GET() { return NextResponse.json({ user: getUser() }); }
