import { NextResponse } from 'next/server';

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as ContactPayload | null;

  if (!body?.name?.trim() || !body?.email?.trim() || !body?.message?.trim()) {
    return NextResponse.json({ message: 'Name, email and message are required' }, { status: 400 });
  }

  await pause(600);

  return NextResponse.json({ ok: true, receivedAt: new Date().toISOString() });
}
