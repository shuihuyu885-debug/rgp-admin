import { NextResponse } from 'next/server';
import { MOCK_GAMES } from '@/data/games.data';

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const game = MOCK_GAMES.find((g) => g.id === id || g.slug === id);

  if (!game) {
    return NextResponse.json(
      { error: 'Game not found' },
      { status: 404, headers: corsHeaders() }
    );
  }

  return NextResponse.json({ data: game }, { headers: corsHeaders() });
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() });
}
