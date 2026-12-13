import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { GamesHub } from '../components/Games/GamesHub';
import { isGameId } from '../data/gamesMeta';
import type { DailyChallengeController } from '../hooks/useDailyChallenge';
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
  dailyChallenge: DailyChallengeController;
  onRecordResult: (input: RecordGameInput) => RecordGameOutcome;
  onCompleteDaily: (xpEarned: number, maxStreak: number) => void;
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
  dailyChallenge,
  onRecordResult,
  onCompleteDaily,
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
  const isDailyView = location.pathname === ROUTES.GAMES_DAILY;

  if (!isMistakesView && !isDailyView && gameId !== undefined && !isGameId(gameId)) {
    return <NotFoundPage onOpenSearch={onOpenSearch} />;
  }

  return (
    <GamesHub
      activeGameId={!isMistakesView && !isDailyView && gameId && isGameId(gameId) ? gameId : null}
      isMistakesView={isMistakesView}
      isDailyView={isDailyView}
      stats={stats}
      rank={rank}
      mistakes={mistakes}
      dailyChallenge={dailyChallenge}
      onSelectGame={(nextId) => navigate(nextId ? gamePath(nextId) : ROUTES.GAMES)}
      onOpenDaily={() => navigate(ROUTES.GAMES_DAILY)}
      onOpenMistakes={() => navigate(ROUTES.GAMES_MISTAKES)}
      onRecordResult={onRecordResult}
      onCompleteDaily={onCompleteDaily}
      onRecordMistake={onRecordMistake}
      onResolveMistake={onResolveMistake}
      onClearMistakes={onClearMistakes}
      onAwardXp={onAwardXp}
    />
  );
};

export default GamesPage;
