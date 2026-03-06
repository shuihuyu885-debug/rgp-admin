import { NextResponse } from 'next/server';
import { MOCK_GAMES } from '@/data/games.data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const provider = searchParams.get('provider');
  const status = searchParams.get('status');
  const search = searchParams.get('search');
  const page = parseInt(searchParams.get('page') ?? '1');
  const limit = Math.min(parseInt(searchParams.get('limit') ?? '20'), 100);

  let games = [...MOCK_GAMES];

  if (category) games = games.filter((g) => g.category === category);
  if (provider) games = games.filter((g) => g.provider.toLowerCase().includes(provider.toLowerCase()));
  if (status) games = games.filter((g) => g.status === status);
  if (search) {
    const q = search.toLowerCase();
    games = games.filter((g) =>
      g.metadata.title.toLowerCase().includes(q) ||
      g.provider.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q)
    );
  }

  const total = games.length;
  const totalPages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;
  const data = games.slice(offset, offset + limit).map((g) => ({
    id: g.id,
    slug: g.slug,
    title: g.metadata.title,
    category: g.category,
    provider: g.provider,
    status: g.status,
    rtp: g.metadata.rtp,
    volatility: g.metadata.volatility,
    thumbnail: g.thumbnail,
    releaseDate: g.metadata.releaseDate,
    tags: g.metadata.tags,
  }));

  return NextResponse.json(
    { data, pagination: { page, limit, total, totalPages } },
    { headers: corsHeaders() }
  );
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() });
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}
