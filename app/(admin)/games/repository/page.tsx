import { GameRepository } from '@/components/games/repository/GameRepository';
import { Suspense } from 'react';

export default function GamesRepositoryPage() {
  return (
    <Suspense>
      <GameRepository />
    </Suspense>
  );
}
