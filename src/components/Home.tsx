import { useEffect, useState } from 'react'
import MallMap from './MallMap.tsx'
import { mallNavigation } from './gps/mallNavigation'
import { checkedDate, mallHours, stores } from '../data/stores'
import StoreDetails from './stores/StoreDetails'
import './Home.css'

//ordonare alfabetica a magazinelor pentru partea de gps
const storeOptions = [...mallNavigation.stores]
  .sort((a, b) => a.name.localeCompare(b.name, 'ro'))
  .map(({ id, name }) => <option key={id} value={id}>{name}</option>)

const Home = ({ email, onLogout }: { email: string; onLogout: () => void }) => {
  const [hoveredStoreId, setHoveredStoreId] = useState<string | null>(null)
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null)
  useEffect(() => {
    if (!selectedStoreId) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setSelectedStoreId(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [selectedStoreId])

  const hoveredStore = hoveredStoreId ? stores[hoveredStoreId] : undefined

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
    <main className="app-container">
      <header className="app-header">
        <div className="app-header-brand">
          <img className="brand-logo app-brand-logo" src="/menisa-logo.svg" alt="Menisa Mall Directory" />
          <div><h1>Explore the mall</h1><p className="signed-in-as">Signed in as {email}</p></div>
        </div>
        <button className="logout-button" type="button" onClick={onLogout}>Sign out</button>
      </header>

      <div className="map-instructions">
        <span>Hover over a shop for hours. Click any shop for offers and seasonal collections.</span>
        <span>Information checked {checkedDate}.</span>
      </div>
      <section className="menisa" aria-label="Navigare în mall">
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

        <div className="mall-map-container"
          onMouseMove={event => {
            const { clientX: x, clientY: y, currentTarget } = event
            const spreStanga = x > window.innerWidth / 2
            const inSus = y > window.innerHeight / 2

            currentTarget.style.setProperty('--tooltip-x', `${x + (spreStanga ? -12 : 12)}px`)
            currentTarget.style.setProperty('--tooltip-y', `${y + (inSus ? -12 : 12)}px`)
            currentTarget.style.setProperty('--tooltip-shift-x', spreStanga ? '-100%' : '0%')
            currentTarget.style.setProperty('--tooltip-shift-y', inSus ? '-100%' : '0%')
          }}
        >
          <div className="menisa-map" role="region" aria-label="Harta parterului" tabIndex={0}>
            <MallMap preserveAspectRatio="xMinYMin meet" onStoreHover={setHoveredStoreId} onStoreClick={id => {
              setDestination(id)
              setSelectedStoreId(id)
            }}>
              {route && startPoint && endPoint && (
                <g aria-hidden="true" pointerEvents="none" strokeLinejoin="round" strokeLinecap="round">
                  {route.length > 1 && (
                    <>

                      <polyline points={routePoints} stroke="white" strokeWidth={13} /> 
                      <polyline className="menisa-route-line" points={routePoints} strokeWidth={8} />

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
          {hoveredStore && (
            <div className="store-hours-tooltip" role="tooltip">
              <strong>{hoveredStore.name}</strong>
              <span>{hoveredStore.hours || mallHours}</span>
              <small>{hoveredStore.hoursNote || 'Mall schedule; tenant hours may vary.'}</small>
            </div>
          )}
        </div>
      </section>
      {selectedStoreId && <StoreDetails selectedStoreId={selectedStoreId} onClose={() => setSelectedStoreId(null)} />}
    </main>
  )
}

export default Home
