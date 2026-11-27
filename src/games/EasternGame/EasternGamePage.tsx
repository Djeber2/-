import React from 'react';
import { PathStageBoard } from '../../components/games/PathStageBoard';
import { usePathStageGame } from '../../hooks/usePathStageGame';

export const EasternGamePage: React.FC = () => {
  const game = usePathStageGame('eastern');

  return (
    <PathStageBoard
      theme="eastern"
      titleAr="لعبة EASTERN NIGHTS"
      subtitleAr="مسار وحيد من 5 خانات · مصباح علاء الدين الآمن والمارد"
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
