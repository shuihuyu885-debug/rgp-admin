import { NextResponse } from 'next/server';
import { MOCK_CONFIGURATIONS } from '@/data/configurations.data';

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const gameId = searchParams.get('gameId');

  let configs = [...MOCK_CONFIGURATIONS];
  if (gameId) configs = configs.filter((c) => c.gameId === gameId);

  return NextResponse.json(
    { data: configs, total: configs.length },
    { headers: corsHeaders() }
  );
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() });
}
