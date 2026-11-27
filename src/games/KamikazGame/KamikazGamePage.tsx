import React from 'react';
import { PathStageBoard } from '../../components/games/PathStageBoard';
import { usePathStageGame } from '../../hooks/usePathStageGame';

export const KamikazGamePage: React.FC = () => {
  // يعتمد على نفس نظام لعبة التفاحة البرمجي بالكامل مع رسومات ومؤثرات طيران مستقلة
  const game = usePathStageGame('kamikaz');

  return (
    <PathStageBoard
      theme="kamikaz"
      titleAr="لعبة KAMIKAZE"
      subtitleAr="مسار جوي من 5 خانات · 12 سطر متدرج"
      colsCount={game.colsCount}
      totalStages={game.totalStages}
      status={game.status}
      currentStage={game.currentStage}
      currentRow={game.currentRow}
      roundNumber={game.roundNumber}
      onStartPrediction={game.startPrediction}
      onPickCell={game.pickCell}
      onNext={game.nextStage}
      onRestart={game.restartGame}
    />
  );
};
