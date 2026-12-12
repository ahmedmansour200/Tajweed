import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { GamesHub } from '../components/Games/GamesHub';
import { isGameId } from '../data/gamesMeta';
import type {
  GameStatsState,
  PlayerRankInfo,
  RecordGameInput,
  RecordGameOutcome,
} from '../hooks/useGameStats';
import { gamePath, ROUTES } from '../routes';
import { NotFoundPage } from './NotFoundPage';

interface GamesPageProps {
  stats: GameStatsState;
  rank: PlayerRankInfo;
  onRecordResult: (input: RecordGameInput) => RecordGameOutcome;
  onOpenSearch?: () => void;
}

export const GamesPage: React.FC<GamesPageProps> = ({
  stats,
  rank,
  onRecordResult,
  onOpenSearch,
}) => {
  const { gameId } = useParams<{ gameId?: string }>();
  const navigate = useNavigate();

  if (gameId !== undefined && !isGameId(gameId)) {
    return <NotFoundPage onOpenSearch={onOpenSearch} />;
  }

  return (
    <GamesHub
      activeGameId={gameId ?? null}
      stats={stats}
      rank={rank}
      onSelectGame={(nextId) => navigate(nextId ? gamePath(nextId) : ROUTES.GAMES)}
      onRecordResult={onRecordResult}
    />
  );
};

export default GamesPage;
