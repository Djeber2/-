import React from 'react';
import { PathStageBoard } from '../../components/games/PathStageBoard';
import { usePathStageGame } from '../../hooks/usePathStageGame';

export const DragonGamePage: React.FC = () => {
  const game = usePathStageGame('dragon');

  return (
    <PathStageBoard
      theme="dragon"
      titleAr="لعبة Dragon's Gold"
      subtitleAr="مسار وحيد من 5 خانات · عملات ذهبية آمنة وتنين ينفث نار"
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
