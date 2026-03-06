import { notFound } from 'next/navigation';
import { getGameById } from '@/data/games.data';
import { GameForm } from '@/components/games/form/GameForm';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditGamePage({ params }: Props) {
  const { id } = await params;
  const game = getGameById(id);
  if (!game) notFound();
  return <GameForm game={game} mode="edit" />;
}
