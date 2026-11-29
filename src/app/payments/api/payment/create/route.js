import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    { success: false, error: 'Payments are unavailable in this demo' },
    { status: 503 }
  );
}
