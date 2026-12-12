import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { GamesHub } from '../components/Games/GamesHub';
import { isGameId } from '../data/gamesMeta';
import type {
  GameStatsState,
  PlayerRankInfo,
  RecordGameInput,
  RecordGameOutcome,
} from '../hooks/useGameStats';
import type { RecordMistakeInput, StoredMistake } from '../hooks/useMistakes';
import { gamePath, ROUTES } from '../routes';
import { NotFoundPage } from './NotFoundPage';

interface GamesPageProps {
  stats: GameStatsState;
  rank: PlayerRankInfo;
  mistakes: StoredMistake[];
  onRecordResult: (input: RecordGameInput) => RecordGameOutcome;
  onRecordMistake: (input: RecordMistakeInput) => void;
  onResolveMistake: (key: string) => void;
  onClearMistakes: () => void;
  onAwardXp: (amount: number) => void;
  onOpenSearch?: () => void;
}

export const GamesPage: React.FC<GamesPageProps> = ({
  stats,
  rank,
  mistakes,
  onRecordResult,
  onRecordMistake,
  onResolveMistake,
  onClearMistakes,
  onAwardXp,
  onOpenSearch,
}) => {
  const { gameId } = useParams<{ gameId?: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const isMistakesView = location.pathname === ROUTES.GAMES_MISTAKES;

  if (!isMistakesView && gameId !== undefined && !isGameId(gameId)) {
    return <NotFoundPage onOpenSearch={onOpenSearch} />;
  }

  return (
    <GamesHub
      activeGameId={!isMistakesView && gameId && isGameId(gameId) ? gameId : null}
      isMistakesView={isMistakesView}
      stats={stats}
      rank={rank}
      mistakes={mistakes}
      onSelectGame={(nextId) => navigate(nextId ? gamePath(nextId) : ROUTES.GAMES)}
      onOpenMistakes={() => navigate(ROUTES.GAMES_MISTAKES)}
      onRecordResult={onRecordResult}
      onRecordMistake={onRecordMistake}
      onResolveMistake={onResolveMistake}
      onClearMistakes={onClearMistakes}
      onAwardXp={onAwardXp}
    />
  );
};

export default GamesPage;
