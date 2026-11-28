import type { NavigationGraph, Point } from './navigationGraph'

export type RouteStrategy = (
  graph: NavigationGraph,
  start: string,
  destination: string,
) => Point[] | null

export const findRoute: RouteStrategy = (graph, start, destination) => {
  if (!graph.has(start) || !graph.has(destination)) return null

  const unvisited = new Set(graph.keys())
  const distances = new Map([[start, 0]])
  const previous = new Map<string, string>()

  // algoritmul Dijkstra
  while (unvisited.size > 0) {
    let closest = ''
    let shortest = Infinity
    //alegere magazin nevizitat cu cel mai mic cost de la start
    for (const id of unvisited) {
      const distance = distances.get(id) ?? Infinity
      if (distance < shortest) {
        closest = id
        shortest = distance
      }
    }

    if (!closest) return null
    if (closest === destination) {
      // traseu de la destinatie inapoi la start prin predecedori
      const route = [graph.get(closest)!.point]
      while (closest !== start) {
        closest = previous.get(closest)!
        route.push(graph.get(closest)!.point)
      }
      return route.reverse() //returneaza ruta de la start la destinatie
    }

    //verificare daca exista drum mai scurt spre un magazin vecin daca mergem prin magazinul curent
    unvisited.delete(closest)
    for (const { to, length } of graph.get(closest)!.links) {
      const distance = shortest + length
      if (distance < (distances.get(to) ?? Infinity)) {
        distances.set(to, distance)
        previous.set(to, closest)
      }
    }
  }

  return null
}
