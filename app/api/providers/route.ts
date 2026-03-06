import { NextResponse } from 'next/server';
import { MOCK_PROVIDERS } from '@/data/providers.data';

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

  let providers = [...MOCK_PROVIDERS];
  if (status) providers = providers.filter((p) => p.status === status);

  return NextResponse.json(
    { data: providers, total: providers.length },
    { headers: corsHeaders() }
  );
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() });
}
