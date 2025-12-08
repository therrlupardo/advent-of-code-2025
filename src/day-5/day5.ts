export function solveTask1(input: string): number {
    const groups = input.split('\n\n');
    const ranges = groups[0].split('\n').map(range => range.split('-').map(x => parseInt(x)));
    const entries = groups[1].split('\n').map(entry => parseInt(entry));
    return entries.filter(entry => isFresh(entry, ranges)).length;
}

export function isFresh(entry: number, ranges: number[][]): boolean {
    return ranges.some(range => range[0] <= entry && entry <= range[1]);
}

export function solveTask2(input: string): number {
    const ranges = input.split('\n\n')[0]
        .split('\n')
        .filter(range => range.length > 0)
        .map(range => range
            .split('-')
            .map(x => parseInt(x))
        ).sort((a, b) => a[0] - b[0]);
    let counter = 0;
    let rangeTemp = ranges[0];
    ranges.slice(1).forEach((range) => {
        if (range[1] <= rangeTemp[1]) {
            return;
        } else if (range[0] > rangeTemp[1]) {
            counter += (rangeTemp[1] - rangeTemp[0] + 1);
            rangeTemp = range;
        } else if (range[0] <= rangeTemp[1]) {
            rangeTemp = [rangeTemp[0], range[1]];
        }

    });
    counter += (rangeTemp[1] - rangeTemp[0] + 1);
    return counter;
}