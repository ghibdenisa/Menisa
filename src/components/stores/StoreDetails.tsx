import { checkedDate, mallHours, mallRewards, seasonalMallEvents, stores, zaraWinterProducts } from '../../data/stores'
import { storeShowcases } from '../../data/showcases'
import { bankExchangeRates } from '../../data/bankExchangeRates'

export default function StoreDetails({ selectedStoreId, onClose }: {
  selectedStoreId: string
  onClose: () => void
}) {
  const selectedStore = stores[selectedStoreId]
  if (!selectedStore) return null
  return (
    <div className="store-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className={selectedStoreId === 'store_bt' || selectedStoreId === 'store_raiffeisen' ? 'store-dialog bank-dialog' : selectedStoreId === 'store_zara' || storeShowcases[selectedStoreId] ? 'store-dialog zara-dialog' : 'store-dialog'} role="dialog" aria-modal="true" aria-labelledby="store-dialog-title">
        <button className="store-dialog-close" type="button" aria-label="Close store details" onClick={onClose}>×</button>
        <p className="eyebrow store-eyebrow">IULIUS MALL CLUJ · STORE DETAILS</p>
        <h2 id="store-dialog-title">{selectedStore.name}</h2>
        <div className="store-hours-row"><span>Opening hours</span><strong>{selectedStore.hours || mallHours}</strong></div>
        {selectedStoreId === 'store_info_center' ? (
          <>
            <h3>Mall events</h3>
            <div className="seasonal-events">
              {seasonalMallEvents.map((event) => <p key={event.sourceLabel}><a href={event.sourceUrl} target="_blank" rel="noreferrer">{event.sourceLabel}</a><span>{event.text}</span></p>)}
            </div>
          </>
        ) : selectedStoreId === 'store_zara' ? (
          <>
            <p className="store-note">Current women's winter outerwear collection, with products and prices from Zara Romania. Prices and stock can change; choose a product to open its official listing.</p>
            <div className="zara-product-grid">
              {zaraWinterProducts.map((product) => (
                <a className="zara-product-card" href={product.url} target="_blank" rel="noreferrer" key={product.url}>
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <strong>{product.name}</strong>
                  <span>{product.price}</span>
                </a>
              ))}
            </div>
            <p className="checked-note">Collection checked {checkedDate}. Images, product availability, and prices are provided by Zara Romania.</p>
          </>
        ) : bankExchangeRates[selectedStoreId] && storeShowcases[selectedStoreId] ? (
          <>
            <h3>{storeShowcases[selectedStoreId].title}</h3>
            <p className="store-note">{storeShowcases[selectedStoreId].intro}</p>
            <div className="bank-showcase-layout">
              <section className="bank-rates-panel" aria-label={`${selectedStore.name} exchange rates`}>
                <h4>Exchange rates</h4>
                <p className="bank-rates-date">Cash desk · RON per unit · {bankExchangeRates[selectedStoreId].updated}</p>
                <table className="bank-rates-table">
                  <thead><tr><th>Currency</th><th>We buy</th><th>We sell</th></tr></thead>
                  <tbody>
                    {bankExchangeRates[selectedStoreId].currencies.map((rate) => (
                      <tr key={rate.code}><th scope="row">{rate.code}</th><td>{rate.buy}</td><td>{rate.sell}</td></tr>
                    ))}
                  </tbody>
                </table>
                <a className="bank-rates-source" href={storeShowcases[selectedStoreId].sourceUrl} target="_blank" rel="noreferrer">Check current rates</a>
              </section>
              <section className="bank-services-panel" aria-label="Bank services">
                <h4>Banking services</h4>
                <div className="bank-services-grid">
                  {storeShowcases[selectedStoreId].items.map((item) => (
                    <a className="bank-service-card" href={storeShowcases[selectedStoreId].sourceUrl} target="_blank" rel="noreferrer" key={item.name}>
                      <strong>{item.name}</strong><span>{item.detail}</span>
                    </a>
                  ))}
                </div>
              </section>
            </div>
            <p className="checked-note">Rates are indicative and may change during the day. Check the bank’s live page before exchanging.</p>
          </>
        ) : storeShowcases[selectedStoreId] ? (
          <>
            <h3>{storeShowcases[selectedStoreId].title}</h3>
            <p className="store-note">{storeShowcases[selectedStoreId].intro}</p>
            <div className="showcase-product-grid">
              {storeShowcases[selectedStoreId].items.map((item) => (
                <a className="showcase-product-card" href={item.url} target="_blank" rel="noreferrer" key={item.name}>
                  {item.image && <img className="showcase-product-image" src={item.image} alt={item.name} loading="lazy" />}
                  <strong>{item.name}</strong>
                  <span>{item.detail}</span>
                </a>
              ))}
            </div>
            <p className="checked-note">Listings checked {checkedDate}. <a href={storeShowcases[selectedStoreId].sourceUrl} target="_blank" rel="noreferrer">{storeShowcases[selectedStoreId].sourceLabel}</a>. Prices, availability, and location stock can change.</p>
          </>
        ) : (
          <>
        <h3>Offers and sales</h3>
        {selectedStore.offer ? (
          <div className="store-offer-card">
            <p>{selectedStore.offer.text}</p>
            {selectedStore.offer.note && <small>{selectedStore.offer.note}</small>}
            <a href={selectedStore.offer.sourceUrl} target="_blank" rel="noreferrer">{selectedStore.offer.sourceLabel}</a>
          </div>
        ) : (
          <p className="store-note">I couldn’t verify a current shop-specific sale for this map label. Check the mall’s current promotions or the retailer for live offers. <a href="https://cluj.iuliusmall.com/ro/promotii" target="_blank" rel="noreferrer">Iulius Mall promotions</a>.</p>
        )}
        <div className="mall-reward-card">
          <strong>Mall-wide reward</strong>
          <p>{mallRewards.text}</p>
          <a href={mallRewards.sourceUrl} target="_blank" rel="noreferrer">{mallRewards.sourceLabel}</a>
        </div>

        <h3>Winter and holiday collections</h3>
        {selectedStore.collection
          ? <div className="store-offer-card"><p>{selectedStore.collection.text}</p><a href={selectedStore.collection.sourceUrl} target="_blank" rel="noreferrer">{selectedStore.collection.sourceLabel}</a></div>
          : <p className="store-note">No dated winter, Christmas, or New Year collection announcement for this store was verified in this lookup.</p>}
        <div className="seasonal-events">
          {seasonalMallEvents.map((event) => <p key={event.sourceLabel}><a href={event.sourceUrl} target="_blank" rel="noreferrer">{event.sourceLabel}</a><span>{event.text}</span></p>)}
        </div>
        <p className="checked-note">Offers checked {checkedDate}; retailer terms, stock, and participating locations can change.</p>
          </>
        )}
      </section>
    </div>
  )
}
