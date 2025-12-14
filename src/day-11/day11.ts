type VertexType = string;

interface Graph {
    vertices: number;
    edges: Map<VertexType, VertexType[]>
}

export function solveTask1(input: string, start: VertexType, end: VertexType): number {
    const graph = inputToGraph(input);

    return findDistanceBetweenVertices(graph, start, end);
}

function inputToGraph(input: string): Graph {
    const data = input.split('\n').filter(x => x.length > 0)
        .map(entry => {
            const vertex = entry.split(':')[0];
            const outputs = entry.split(':')[1].split(' ').filter(x => x.length > 0);
            return [vertex, outputs] as [VertexType, VertexType[]];
        });
    return {
        vertices: data.length,
        edges: new Map<VertexType, VertexType[]>(data)
    } satisfies Graph;
}

function findDistanceBetweenVertices(graph: Graph, start: VertexType, end: VertexType): number {
    const visited = new Set<VertexType>();
    const topologicalOrder: VertexType[] = [];

    function topologicalSortDFS(vertex: VertexType) {
        visited.add(vertex);
        const neighbours = graph.edges.get(vertex);
        neighbours?.forEach(neighbour => {
            if (!visited.has(neighbour)) {
                topologicalSortDFS(neighbour);
            }
        })
        topologicalOrder.push(vertex);
    }

    [...graph.edges.keys()].forEach(vertex => {
        if (!visited.has(vertex)) {
            topologicalSortDFS(vertex);
        }
    })

    topologicalOrder.reverse();

    const dp = new Map<VertexType, number>();
    [...graph.edges.keys()].forEach(vertex => dp.set(vertex, 0));
    dp.set(start, 1);

    topologicalOrder.forEach(vertex => {
        const currentValue = dp.get(vertex) ?? 0;
        if (currentValue === 0) {
            return;
        }
        graph.edges.get(vertex)?.forEach(neighbour => {
                dp.set(neighbour, currentValue + (dp.get(neighbour) ?? 0));
            }
        )
    })
    return dp.get(end) ?? 0;
}

export function solveTask2(input: string, start: VertexType, end: VertexType, through: VertexType[]): number {
    const graph = inputToGraph(input);

    const vertices = [start, ...through, end];
    const numberOfPaths = findNumberOfPathsContaining(vertices, graph);
    through.reverse();
    const vertices2 = [start, ...through, end];
    const numberOfPaths2 = findNumberOfPathsContaining(vertices2, graph);
    return numberOfPaths + numberOfPaths2;
}

function findNumberOfPathsContaining(vertices: VertexType[], graph: Graph): number {
    return vertices
        .map((_, index) => [vertices[index], vertices[index + 1]])
        .filter(([a, b]) => a !== undefined && b !== undefined)
        .map(pair => {
            const distance = findDistanceBetweenVertices(graph, pair[0], pair[1]);
            return distance;
        }).reduce((a, b) => a * b, 1);
}

