import { useState } from 'react'
import MallMap from './MallMap.tsx'
import { mallNavigation } from './gps/mallNavigation'
import './Home.css'

//ordonare alfabetica a magazinelor pentru partea de gps
const storeOptions = [...mallNavigation.stores]
  .sort((a, b) => a.name.localeCompare(b.name, 'ro'))
  .map(({ id, name }) => <option key={id} value={id}>{name}</option>)

const Home = () => {
  const [start, setStart] = useState('')
  const [destination, setDestination] = useState('')

  const directions = mallNavigation.getDirections(start, destination)
  const route = directions?.route
  const startPoint = route?.[0]
  const endPoint = route?.[route.length - 1]
  const routePoints = route?.map(([x, y]) => `${x},${y}`).join(' ') //trasnformare magazine selectate in ["entrance_mag1, corridor_mag1", "entrance_mag2, corridor_mag2"]

  let status = ''
  if (directions) {
    if (start === destination) {
      status = 'Esti deja la destinatie!'
    } else if (route) {
      status = `Traseu de la ${directions.from} la ${directions.to}.`
    } else {
      status = 'Nu exista o ruta intre magazinele selectate'
    }
  }

  return (
    <main className="menisa" aria-label="Navigare în mall">
      <div>
        <div className="menisa-fields">
          <label>
            Langa ce magazin esti?
            <select value={start} onChange={event => setStart(event.target.value)}>
              <option value="">Alege plecarea</option>
              {storeOptions}
            </select>
          </label>

          <label>
            Unde vrei sa ajungi?
            <select value={destination} onChange={event => setDestination(event.target.value)}>
              <option value="">Alege destinatia</option>
              {storeOptions}
            </select>
          </label>
        </div>

        <p className="menisa-status" role="status">{status}</p>
        <p className="menisa-hint">
          Gliseaza pe harta sau întoarce telefonul ca să vezi planul întreg.
        </p>
      </div>

      <div className="menisa-map" role="region" aria-label="Harta parterului" tabIndex={0}>
        <MallMap preserveAspectRatio="xMinYMin meet" onStoreClick={setDestination}>
          {route && startPoint && endPoint && (
            <g aria-hidden="true" pointerEvents="none" strokeLinejoin="round" strokeLinecap="round">
              {route.length > 1 && (
                <>
                  // linia dintre magazinele selectate
                  <polyline points={routePoints} stroke="white" strokeWidth={13} /> 
                  <polyline className="menisa-route-line" points={routePoints} strokeWidth={8} />
                  //bulina de la destinatie 
                  <circle
                    className="menisa-route-end"
                    cx={endPoint[0]}
                    cy={endPoint[1]}
                    r={9}
                    stroke="white"
                    strokeWidth={3}
                  />
                </>
              )}
              //bulina de la start
              //pusa separat ca sa fie afisata si cand magazinul de start coincide cu magazinul de destinatie
              <circle
                className="menisa-route-start"
                cx={startPoint[0]}
                cy={startPoint[1]}
                r={9}
                stroke="white"
                strokeWidth={3}
              />
            </g>
          )}
        </MallMap>
      </div>
    </main>
  )
}

export default Home