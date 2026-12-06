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
      status = 'You’re already at your destination!'
    } else if (route) {
      status = `Route from ${directions.from} to ${directions.to}.`
    } else {
      status = 'No route was found between the selected stores.'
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
      <section className="menisa" aria-label="Mall navigation">
        <div>
          <div className="menisa-fields">
            <label>
              Which store are you near?
              <select value={start} onChange={event => setStart(event.target.value)}>
                <option value="">Choose a starting point</option>
                {storeOptions}
              </select>
            </label>

            <label>
              Where would you like to go?
              <select value={destination} onChange={event => setDestination(event.target.value)}>
                <option value="">Choose a destination</option>
                {storeOptions}
              </select>
            </label>
          </div>

          <p className="menisa-status" role="status">{status}</p>
          <p className="menisa-hint">
            Swipe across the map or rotate your phone to see the full floor plan.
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
          <div className="menisa-map" role="region" aria-label="Ground floor map" tabIndex={0}>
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
