export function solveTask1(input: string): number {
    const banks = input.split('\n');
    return banks.map(bank => Number.parseInt(getHighestNumberOfGivenLength(bank, 2))).reduce((a, b) => a + b, 0);
}

export function getHighestNumberIn(text: string): number {
    return text.split('')
        .map(x => Number.parseInt(x))
        .reduce((a, b) => Math.max(a, b), 0);
}


export function solveTask2(input: string): number {
    return input.split('\n')
        .map(bank => Number.parseInt(getHighestNumberOfGivenLength(bank, 12)))
        .reduce((a, b) => a + b, 0);
}

function getHighestNumberOfGivenLength(bank: string, givenLength: number): string {
    if (givenLength === 0) {
        return ``;
    }
    const toCheck = bank.substring(0, bank.length - (givenLength - 1));
    const highestNumber = getHighestNumberIn(toCheck);
    const index = bank.indexOf(highestNumber.toString());
    return `${highestNumber}${getHighestNumberOfGivenLength(bank.substring(index + 1, bank.length), givenLength - 1)}`
}