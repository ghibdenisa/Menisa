export type Point = readonly [x: number, y: number]

type Link = { to: string; length: number }

export type NavigationGraph = ReadonlyMap<string, {
  point: Point
  links: readonly Link[]
}>

export class GraphBuilder {
  private readonly points = new Map<string, Point>()
  private readonly segments: [string, string][] = []

  addPoint(id: string, point: Point) {
    if (this.points.has(id)) throw new Error(`Duplicate map point: ${id}`)
    this.points.set(id, point)
  }

  connect(from: string, to: string) {
    this.segments.push([from, to])
  }

  build(): NavigationGraph {
    const graph = new Map<string, { point: Point; links: Link[] }>()
    for (const [id, point] of this.points) {
      graph.set(id, { point, links: [] })
    }

    for (const [from, to] of this.segments) {
      const start = graph.get(from)
      const end = graph.get(to)
      if (!start || !end) throw new Error(`Unknown map point in segment: ${from} – ${to}`)

      const [x1, y1] = start.point
      const [x2, y2] = end.point
      const length = Math.hypot(x2 - x1, y2 - y1) //calculare cost intre magazine
      start.links.push({ to, length })
      end.links.push({ to: from, length })
    }

    return graph
  }
}
