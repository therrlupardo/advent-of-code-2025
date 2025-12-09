const OPERATOR_MULTIPLY = '*';
const OPERATOR_PLUS = '+';
type Operator = typeof OPERATOR_MULTIPLY | typeof OPERATOR_PLUS;

export function solveTask1(input: string): number {
    const data = input.split('\n')
        .filter(entry => entry.length > 0)
        .map(entry => entry
            .split(' ')
            .filter(x => x.length > 0)
        );
    const transposed = transposeArray(data);

    return transposed.map(row => {
        const operator = row.at(-1) as Operator;
        const result = row.reduce((total, current) => {
            if (current === OPERATOR_MULTIPLY || current === OPERATOR_PLUS) {
                return total;
            }
            if (operator === OPERATOR_MULTIPLY) {
                return total * (+current);
            }
            return total + (+current);
        }, operator === OPERATOR_MULTIPLY ? 1 : 0);

        return result;
    }).reduce((a, b) => a + b, 0);
}

export function solveTask2(input: string): number {
    const parsed = input.split('\n').filter(entry => entry.length > 0).map(entry => entry.split(''));
    const data = transposeArray(parsed);
    const operators = data.map(row => row.at(-1)).filter(x => x !== ' ').map(x => x as Operator);
    const numbers = data.map(row => row
        .slice(0, -1)
        .join('')
        .trim()
        )
        .map(entry => entry === '' ? 'X,' : `${entry},`)
        .join('')
        .split('X')
        .map(entry => entry.split(',').filter(x => x.length > 0).map(x => Number.parseInt(x)))
    ;

    return numbers.map((entry, index) => {
        const operator = operators[index];
        if (operator === OPERATOR_MULTIPLY) {
            return entry.reduce((a, b) => a * b, 1);
        }
        return entry.reduce((a, b) => a + b, 0);
    }).reduce((a, b) => a + b, 0);
}

function transposeArray(array: string[][]): string[][] {
    return array[0].map((_, colIndex) => array.map(row => row[colIndex]));
}