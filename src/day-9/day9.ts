type Point = `${number},${number}`;

export function solveTask1(input: string): number {
    const points = input.split('\n').filter(entry => entry.length > 0);

    let largestField = 0;
    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            const pointA = points[i].split(',').map(x => Number.parseInt(x));
            const pointB = points[j].split(',').map(x => Number.parseInt(x));
            const field = (Math.abs(pointA[0] - pointB[0]) + 1) * (Math.abs(pointA[1] - pointB[1]) + 1);
            if (field > largestField) {
                largestField = field;
            }
        }
    }
    return largestField;
}

export function solveTask2(input: string): number {
    const points = input.split('\n').filter(x => x.length > 0) as Point[];

    let largestField = 0;
    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            const pointA = points[i].split(',');
            const pointB = points[j].split(',');
            const field = (Math.abs(+pointA[0] - +pointB[0]) + 1) * (Math.abs(+pointA[1] - +pointB[1]) + 1);
            if (field > largestField && !hasIntersection(points[i], points[j], points)) {
                largestField = field;
            }
        }
    }
    return largestField;
}

function hasIntersection(pointA: Point, pointB: Point, points: Point[]): boolean {
    const [x1, y1] = pointA.split(',').map(x => Number.parseInt(x));
    const [x2, y2] = pointB.split(',').map(x => Number.parseInt(x));
    for (let i = 0; i < points.length; i++) {
        const j = (i + 1) % points.length;
        const [xA, yA] = points[i].split(',').map(x => Number.parseInt(x));
        const [xB, yB] = points[j].split(',').map(x => Number.parseInt(x));
        if (yA === yB && Math.min(y1, y2) < yA && yA < Math.max(y1, y2)) {
            if (Math.max(Math.min(x1, x2), Math.min(xA, xB)) < Math.min(Math.max(x1, x2), Math.max(xA, xB))) {
                return true;
            }
        }
        if (xA === xB && Math.min(x1, x2) < xA && xA < Math.max(x1, x2)) {
            if (Math.max(Math.min(y1, y2), Math.min(yA, yB)) < Math.min(Math.max(y1, y2), Math.max(yA, yB))) {
                return true;
            }
        }
    }
    return false;
}