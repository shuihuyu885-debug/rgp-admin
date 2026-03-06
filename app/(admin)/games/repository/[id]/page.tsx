import { notFound } from 'next/navigation';
import { getGameById } from '@/data/games.data';
import { GameDetailView } from '@/components/games/detail/GameDetailView';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function GameDetailPage({ params }: Props) {
  const { id } = await params;
  const game = getGameById(id);
  if (!game) notFound();
  return <GameDetailView game={game} />;
}
