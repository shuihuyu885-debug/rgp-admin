import { NextResponse } from 'next/server';
import { MOCK_WEBSITES } from '@/data/websites.data';

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');

  let websites = [...MOCK_WEBSITES];
  if (status) websites = websites.filter((w) => w.status === status);

  const data = websites.map((w) => ({
    id: w.id,
    domain: w.domain,
    displayName: w.displayName,
    status: w.status,
    operatorName: w.operator.name,
    jurisdiction: w.operator.jurisdiction,
    enabledGamesCount: w.enabledGames.length,
    monthlyActiveUsers: w.monthlyActiveUsers,
    totalWagered: w.totalWagered,
    currency: w.currency,
    lastDeployedAt: w.lastDeployedAt,
  }));

  return NextResponse.json(
    { data, total: data.length },
    { headers: corsHeaders() }
  );
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() });
}
