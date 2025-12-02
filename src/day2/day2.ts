export function solveTask1(input: string): number {
    return input.split(',')
        .map(entry => entry.split('-'))
        .map(([start, end]) => {
            let counter = 0;
            for (let i = parseInt(start); i <= parseInt(end); i++) {
                if (areAllSignsTwoPairs(`${i}`)) {
                    counter += i;
                }
            }
            return counter;
        })
        .reduce((a, b) => a + b, 0);
}

export function areAllSignsTwoPairs(id: string): boolean {
    if (id.length % 2 === 1) {
        return false;
    }
    for (let i = 0; i < id.length / 2; i += 1) {
        const pairIndex = id.length / 2 + i;
        if (id[i] !== id[pairIndex]) {
            return false;
        }
    }
    return true;
}

export function solveTask2(input: string): number {
    return input.split(',')
        .map(entry => entry.split('-'))
        .map(([start, end]) => {
            let counter = 0;
            for (let i = parseInt(start); i <= parseInt(end); i++) {
                if (isInvalidIdPart2(`${i}`)) {
                    counter += i;
                }
            }
            return counter;
        })
        .reduce((a, b) => a + b, 0);
}

export function isInvalidIdPart2(id: string): boolean {
    if ([3,5,7].includes(id.length)) {
        return areAllSignsTheSame(id);
    }
    if ([4, 8, 10].includes(id.length)) {
        return areAllSignsTwoPairs(id) || areAllSignsTheSame(id) || areAllSignsSamePairs(id);
    }
    if (id.length === 2) {
        return id.startsWith(id[1]);
    }
    if (id.length === 6) {
        return areAllSignsTheSame(id) || areAllSignsSamePairs(id) || areAllSignsSameTriplets(id);
    }
    if (id.length === 9){
        return areAllSignsTheSame(id) || areAllSignsSameTriplets(id);
    }
    return false;
}

function areAllSignsTheSame(input: string): boolean {
    return input.split('').every(entry => entry === input[0]);
}

function areAllSignsSamePairs(input: string): boolean {
    return input.split('').every((entry, index) => {
        if (index + 2 >= input.length) {
            return true;
        }
        return entry === input[index + 2]
    });
}

function areAllSignsSameTriplets(input: string): boolean {
    return input.split('').every((entry, index) => {
        if (index + 3 >= input.length) {
            return true;
        }
        return entry === input[index + 3];
    });
}