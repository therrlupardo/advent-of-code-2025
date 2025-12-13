// @ts-ignore
import solver from 'javascript-lp-solver';

export function solveTask1(input: string): number {
    return input.split('\n')
        .filter(entry => entry.length > 0)
        .map(entry => {
            const lights = entry.split(' ')[0].slice(1, -1).split('').map(x => x === '#' ? 1 : 0).join('');
            const buttons = entry.split(' ').slice(1, -1)
                .map(x => {
                        const clicked = x.slice(1, -1)
                            .split(',');
                        const final = new Array<number>(lights.length).fill(0);
                        clicked.forEach(x => final[+x] = 1);
                        return final.join('');
                    }
                );
            // console.debug({lights, buttons});
            let iterations = 0;
            let found = false;
            let toCheck = buttons;
            while (!found) {
                iterations++;
                let nextCheck: string[] = [];
                toCheck.forEach(check => {
                    if (check === lights) {
                        found = true
                        return;
                    }
                    buttons.forEach(button => {
                        nextCheck.push(xor(check, button, lights.length));
                    })
                });
                toCheck = new Array(...new Set(nextCheck));
            }
            return iterations;
        })
        .reduce((a, b) => a + b, 0);
}

function xor(a: string, b: string, maxLength: number): string {
    return (parseInt(a, 2) ^ parseInt(b, 2)).toString(2).padStart(maxLength, '0');
}

export function solveTask2(input: string): number {
    return input.split('\n')
        .filter(entry => entry.length > 0)
        .map(entry => {
            const joltages = entry.split(' ').at(-1)!
                .slice(1, -1)
                .split(',')
                .map(x => ({equal: +x}));
            const buttons = entry.split(' ').slice(1, -1).map(x => x.slice(1, -1).split(',').map(x => Number.parseInt(x)));

            const constraints: Record<string, {equal: number}> = {};
            const ints: Record<string, number> = {};
            joltages.forEach((jolt, index) => {
                constraints[`eq${index}`] = jolt;
                ints[`var${index}`] = 1
            })
            const variables: Record<string, Record<string, number>> = {};
            buttons.forEach((combination, index) => {
                variables[`var${index}`] = {sum:1};
                combination.forEach(entry => {
                    variables[`var${index}`][`eq${entry}`] = 1;
                    }
                )
            });
            return solver.Solve({
                optimize: 'sum',
                opType: 'min',
                constraints,
                variables,
                ints
            }).result;
        })
        .reduce((a, b) => a + b, 0);
}