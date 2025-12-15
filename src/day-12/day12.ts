export function solveTask1(input: string): number {
    const data = input.split('\n\n');
    const packages = data.slice(0, 6)
        .map(entry => entry.split('\n')
            .filter(x => x.length > 0)
        )
        .map(x => x.slice(1, 4));
    const entries = data.slice(6)[0]
        .split('\n')
        .filter(x => x.length > 0)
        .map(entry => {
            const [x, y] =  entry.split(': ')[0].split('x').map(x => Number.parseInt(x));
            const numberOfItems = entry.split(': ')[1].split(' ').map(x => Number.parseInt(x));
            const totalBoxesSize = numberOfItems.map((entry, index) => {
                const pack = packages[index];
                const packageSize = [...pack.join('')].filter(x => x === '#').length;
                return entry * packageSize;
            }).reduce((a, b) => a + b, 0);
            return {x, y, numberOfItems, size: x * y, totalBoxesSize, tooBig: (totalBoxesSize > (x * y))};
        });

    const tooBigEntries = entries.filter(entry => entry.tooBig).length;
    // this is dumb, but actually solved task :D
    return entries.length - tooBigEntries;
}

