const BEAM = '|';
const SPLITTER = '^';
const START = 'S';
const EMPTY = '.';
type Field = typeof BEAM | typeof SPLITTER | typeof START | typeof EMPTY;
type Board = Field[][];

export function solveTask1(input: string): number {
    const {board} = traverseBoard(input.split('\n').filter(Boolean).map(line => line.split('')) as Board);

    let counter = 0;
    for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board[i].length; j++) {
            if (board[i][j] === SPLITTER && board[i - 1][j] === BEAM) {
                counter++;
            }
        }
    }
    return counter;
}

export function solveTask2(input: string): number {
    const { totalCost } = traverseBoard(input.split('\n').filter(Boolean).map(line => line.split('')) as Board);
    return totalCost;
}

function traverseBoard(board: Board): { board: Board, totalCost: number } {
    const costMap = new Map<`${number}:${number}`, number>();
    for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board[i].length; j++) {
            if (board[i][j] === EMPTY) {
                costMap.set(`${i}:${j}`, 0);
            }
            if (board[i][j] === SPLITTER) {
                costMap.set(`${i}:${j}`, costMap.get(`${i - 1}:${j}`) ?? 1);
            }
            if (board[i][j] === START) {
                costMap.set(`${i}:${j}`, 1);
            }
            if (i > 0) {
                if (board[i - 1][j] === START) {
                    board[i][j] = BEAM;
                    costMap.set(`${i}:${j}`, 1);
                }
                if (board[i - 1][j] === BEAM && board[i][j] === EMPTY) {
                    board[i][j] = BEAM;
                    costMap.set(`${i}:${j}`, (costMap.get(`${i - 1}:${j}`) ?? 0));
                }
                if (j !== board.length - 1 && board[i][j + 1] === SPLITTER && board[i - 1][j + 1] === BEAM) {
                    board[i][j] = BEAM;
                    const beamCost = costMap.get(`${i - 1}:${j + 1}`) ?? 0;
                    const currentCost = costMap.get(`${i}:${j}`) ?? 0;
                    costMap.set(`${i}:${j}`, beamCost + currentCost);
                }
                if (j !== 0 && board[i][j - 1] === SPLITTER && board[i - 1][j - 1] === BEAM) {
                    board[i][j] = BEAM;
                    const beamCost = costMap.get(`${i - 1}:${j - 1}`) ?? 0;
                    const currentCost = costMap.get(`${i}:${j}`) ?? 0;
                    costMap.set(`${i}:${j}`, beamCost + currentCost);
                }
            }
        }
    }
    const totalCost = (board.at(-1) as Field[]).map((_, j) => costMap.get(`${board.length - 1}:${j}`)).reduce((a, b) => (a ?? 0) + (b ?? 0), 0);
    return {board, totalCost: totalCost ?? 0};
}
