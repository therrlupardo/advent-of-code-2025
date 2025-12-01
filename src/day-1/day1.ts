export function solveTask1(input: string): number {
    let position = 50;
    let password = 0;
    const moves = input.split('\n').filter(entry => entry.length > 0);
    moves.forEach(move => {
        const direction = move[0];
        const steps = parseInt(move.substring(1));
        position = (direction === 'R' ? position + steps : position - steps) % 100;
        if (position === 0) {
            password++;
        }
    })
    return password;
}

export function solveTask2(input: string): number {
    let position = 50;
    let password = 0;
    const moves = input.split('\n').filter(entry => entry.length > 0);
    moves.forEach(move => {
        const currentPosition = position;
        const direction = move[0];
        const steps = parseInt(move.substring(1));
        position = (direction === 'R' ? position + (steps % 100) : position - (steps % 100));

        const fullRotations = Math.floor(steps/100);
        password += fullRotations;
        if (currentPosition > 0 && position <= 0 || currentPosition < 100 && position >= 100) {
            password++;
        }

        if (position >= 0) {
            position = position % 100;
        } else {
            position = (100 + position) % 100
        }
    })
    return password;
}