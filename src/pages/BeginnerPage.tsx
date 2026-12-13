import React from 'react';
import { BeginnerPathView } from '../components/Beginner/BeginnerPathView';
import type { BeginnerPathController } from '../hooks/useBeginnerPath';
import type { RecordMistakeInput } from '../hooks/useMistakes';

interface BeginnerPageProps {
  beginner: BeginnerPathController;
  onAwardXpAndStreak: (xp: number, streak: number) => void;
  onRecordMistake: (input: RecordMistakeInput) => void;
}

export const BeginnerPage: React.FC<BeginnerPageProps> = ({
  beginner,
  onAwardXpAndStreak,
  onRecordMistake,
}) => {
  return (
    <BeginnerPathView
      beginner={beginner}
      onAwardXpAndStreak={onAwardXpAndStreak}
      onRecordMistake={onRecordMistake}
    />
  );
};

export default BeginnerPage;
