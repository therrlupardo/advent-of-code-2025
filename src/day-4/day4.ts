const ROLL = '@';
const EMPTY = '.';
const MARK = 'x';
type Field = typeof ROLL | typeof EMPTY | typeof MARK;
type Board = Field[][];

function countRemovableRolls(board: Board): {counter: number, board: Board} {
    let counter = 0;
    const finalBoard = board.map(x => x.map(y => y));
    for (let x = 0; x < board.length; x++) {
        for (let y = 0; y < board[x].length; y++) {
            const numberOfRollNeighbours = countRollNeighbours(board, x, y);
            if (numberOfRollNeighbours < 4 && isRoll(board[x][y])) {
                counter++;
                finalBoard[x][y] = MARK;
            }
        }
    }
    return {counter, board: finalBoard};
}

export function solveTask1(input: string): number {
    const board: Board = input.split('\n')
        .filter(entry => entry.length > 0)
        .map(entry => entry.split('').map(x => x as Field));
    const result = countRemovableRolls(board);
    return result.counter;
}

function isRoll(field: Field): field is typeof ROLL {
    return field === ROLL;
}

function countRollNeighbours(board: Board, x: number, y: number): number {
    let counter = 0;
    if (x - 1 >= 0) {
        if (y - 1 >= 0) {
            counter += +isRoll(board[x - 1][y - 1]);
        }
        counter += +isRoll(board[x - 1][y]);
        if (y + 1 < board.length) {
            counter += +isRoll(board[x - 1][y + 1]);
        }
    }
    if (x + 1 < board.length) {
        if (y - 1 >= 0) {
            counter += +isRoll(board[x + 1][y - 1]);
        }
        counter += +isRoll(board[x + 1][y]);
        if (y + 1 < board.length) {
            counter += +isRoll(board[x + 1][y + 1]);
        }
    }
    if (y - 1 >= 0) {
        counter += +isRoll(board[x][y - 1]);
    }
    if (y + 1 < board.length) {
        counter += +isRoll(board[x][y + 1]);
    }
    return counter;
}

export function solveTask2(input: string): number {
    let board = input.split('\n')
        .filter(entry => entry.length > 0)
        .map(entry => entry.split('').map(x => x as Field));
    let total = 0;
    while (true) {
        let result = countRemovableRolls(board);
        total += result.counter;
        if (result.counter === 0) {
            break;
        }
        board = result.board;
    }
    return total;
}