import React from 'react';
import { PathStageBoard } from '../../components/games/PathStageBoard';
import { usePathStageGame } from '../../hooks/usePathStageGame';

export const AppleGamePage: React.FC = () => {
  const game = usePathStageGame('apple');

  return (
    <PathStageBoard
      theme="apple"
      titleAr="لعبة APPLE OF FORTUNE"
      subtitleAr="مسار وحيد من 5 خانات · سطر بسطر"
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
