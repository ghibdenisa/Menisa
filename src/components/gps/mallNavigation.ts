import { findRoute } from './findRoute'
import type { RouteStrategy } from './findRoute'
import { corridorPoints, corridors, stores } from './mallLayout'
import { GraphBuilder } from './navigationGraph'

//transformare harta cu magazine intr-un graf
const builder = new GraphBuilder()
for (const [id, point] of Object.entries(corridorPoints)) {
  builder.addPoint(id, point)
}
for (const [from, to] of corridors) {
  builder.connect(from, to)
}
for (const { id, entrance, corridor } of stores) {
  builder.addPoint(id, entrance)
  builder.connect(id, corridor)
}
const graph = builder.build()

//aplicam Dijkstra pe graful creat
export function createMallNavigation(strategy: RouteStrategy) {
  return {
    stores: stores.map(({ id, name }) => ({ id, name })),

    getDirections(startId: string, destinationId: string) {
      const start = stores.find(({ id }) => id === startId)
      const destination = stores.find(({ id }) => id === destinationId)
      if (!start || !destination) return null

      return {
        from: start.name,
        to: destination.name,
        route: strategy(graph, start.id, destination.id),
      }
    },
  }
}

export const mallNavigation = createMallNavigation(findRoute)
