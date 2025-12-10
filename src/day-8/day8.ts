type PointAsString = `${number},${number},${number}`;
type PairOfPointsAsString = `${PointAsString}|${PointAsString}`;

export function solveTask1(input: string, numberOfPaths: number): number {
    const {pairs} = extractDataFromInput(input);

    const clusters: Set<PointAsString>[] = [];
    const sorted = [...pairs.entries()]
        .sort((a, b) => a[1] - b[1])
        .splice(0, numberOfPaths)
        .map(entry => {
            const [pointA, pointB] = entry[0].split('|') as PointAsString[];
            return pointA < pointB ? `${pointA}|${pointB}` : `${pointB}|${pointA}`;
        })
        .sort();
    sorted
        .forEach(pair => {
        const [pointA, pointB] = pair.split('|') as PointAsString[];
        const clusterWithA = clusters.findIndex(c => c.has(pointA));
        const clusterWithB = clusters.findIndex(c => c.has(pointB));
        if (clusterWithA !== -1 && clusterWithB !== -1) {
            if (clusterWithA === clusterWithB) {
                return;
            }
            clusters[clusterWithA] = new Set([...clusters[clusterWithA], ...clusters[clusterWithB]]);
            clusters[clusterWithB] = new Set();
            return;
        }
        if (clusterWithA !== -1) {
            clusters[clusterWithA].add(pointB);
            return;
        }
        if (clusterWithB !== -1) {
            clusters[clusterWithB].add(pointA);
            return;
        }
        clusters.push(new Set([pointA, pointB]));
    })
    return clusters.map(cluster => cluster.size)
        .sort((a, b) => b - a)
        .splice(0, 3)
        .reduce((a, b) => a * b, 1);
}

function extractDataFromInput(input: string) {
    const points = input.split('\n')
        .filter(entry => entry.length > 0) as PointAsString[];
    const pairs = new Map<PairOfPointsAsString, number>();
    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            const pointA = points[i];
            const pointB = points[j];
            const distance = distanceBetweenPoints(pointA, pointB);
            pairs.set(pointsToPairs(pointA, pointB), distance);
        }
    }
    return {points, pairs};
}

export function solveTask2(input: string): number {
    const {points, pairs} = extractDataFromInput(input);

    const clusters: Set<PointAsString>[] = [];
    const sorted = [...pairs.entries()]
        .sort((a, b) => a[1] - b[1])
        .map(entry => {
            const [pointA, pointB] = entry[0].split('|') as PointAsString[];
            return pointA < pointB ? `${pointA}|${pointB}` : `${pointB}|${pointA}`;
        })

    let lastEdge: string | undefined = undefined;
    sorted
        .forEach(pair => {
            if (lastEdge !== undefined) {
                return;
            }
            const [pointA, pointB] = pair.split('|') as PointAsString[];
            const clusterWithA = clusters.findIndex(c => c.has(pointA));
            const clusterWithB = clusters.findIndex(c => c.has(pointB));
            if (clusterWithA !== -1 && clusterWithB !== -1) {
                if (clusterWithA === clusterWithB) {
                    return;
                }
                clusters[clusterWithA] = new Set([...clusters[clusterWithA], ...clusters[clusterWithB]]);
                clusters[clusterWithB] = new Set();
                if (clusters[clusterWithA].size === points.length) {
                    lastEdge = pair;
                }
                return;
            }
            if (clusterWithA !== -1) {
                clusters[clusterWithA].add(pointB);
                if (clusters[clusterWithA].size === points.length) {
                    lastEdge = pair;
                }
                return;
            }
            if (clusterWithB !== -1) {
                clusters[clusterWithB].add(pointA);
                if (clusters[clusterWithB].size === points.length) {
                    lastEdge = pair;
                }
                return;
            }
            clusters.push(new Set([pointA, pointB]));
        });
    if (!lastEdge) {
        console.debug(clusters.filter(cluster => cluster.size !== 0));
        throw new Error('No last edge found');
    }
    const [point1, point2] = (lastEdge as string).split('|') as PointAsString[];
    return (+point1.split(',')[0]) * (+point2.split(',')[0]);
}

function distanceBetweenPoints(point1: PointAsString, point2: PointAsString): number {
    const [x1, y1, z1] = point1.split(',').map(x => Number.parseInt(x));
    const [x2, y2, z2] = point2.split(',').map(x => Number.parseInt(x));
    return Math.sqrt(Math.pow((x1 - x2), 2) + Math.pow((y1 - y2), 2) + Math.pow((z1 - z2), 2));
}

function pointsToPairs(point1: PointAsString, point2: PointAsString): PairOfPointsAsString {
    return `${point1}|${point2}`;
}