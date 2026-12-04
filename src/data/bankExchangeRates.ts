export const bankExchangeRates: Record<string, { updated: string; currencies: Array<{ code: string; buy: string; sell: string }> }> = {
  store_bt: {
    updated: '3 Dec 2026',
    currencies: [
      { code: 'EUR', buy: '5.2500', sell: '5.4400' },
      { code: 'USD', buy: '4.8200', sell: '5.0650' },
      { code: 'GBP', buy: '6.2200', sell: '6.5650' },
      { code: 'CHF', buy: '5.6850', sell: '5.9100' },
    ],
  },
  store_raiffeisen: {
    updated: '3 Dec 2026',
    currencies: [
      { code: 'EUR', buy: '5.2655', sell: '5.4175' },
      { code: 'USD', buy: '4.8390', sell: '5.0210' },
      { code: 'GBP', buy: '6.3179', sell: '6.4807' },
      { code: 'CHF', buy: '5.7362', sell: '5.8794' },
    ],
  },
}
