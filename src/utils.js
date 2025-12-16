import  { WINNING_COMBINATIONS } from "./winning.combinations";

export const PLAYERS = { X: "Player 1", O: "Player 2" };
export const INTIAL_GAME_BOARD = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

export const deriveAcrtivePlayer = (gameTurns) => {
  let activePlayer = "X";

  if (gameTurns.length > 0 && gameTurns[0].player === "X") {
    activePlayer = "O";
  }

  return activePlayer;
};

export const deriveGameBoard = (gameTurns) => {
  // Derive gameBoardValue from turns prop it is computed value from some state.
  let gameBoardValue = [
    ...INTIAL_GAME_BOARD.map((innerArray) => [...innerArray]),
  ];

  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoardValue[row][col] = player;
  }

  return gameBoardValue;
};

export const deriveWinner = (gameBoardValue, players) => {
  let winner;

  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol =
      gameBoardValue[combination[0].row][combination[0].column];
    const secondSquareSymbol =
      gameBoardValue[combination[1].row][combination[1].column];
    const thirdSquareSymbol =
      gameBoardValue[combination[2].row][combination[2].column];
    if (
      firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      winner = players[firstSquareSymbol];
    }
  }

  return winner;
};
