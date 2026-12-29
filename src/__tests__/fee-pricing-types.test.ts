import type { FeePricing } from '../types';

describe('FeePricing (buyer view)', () => {
  it('accepts what the API sends a shopper, and has no merchant figures', () => {
    const pricing: FeePricing = {
      mode: 'live',
      customer_total: '2107.69',
      customer_fees: '107.69',
      fees: [{ label: 'Inkress', amount: '107.69', percent: '2.5', flat_amount: '50.00', flat_currency: 'JMD' }],
      conditional_fees: [{ label: 'Foreign card fee', percent: '1.5', conditions: { card_country: 'foreign' }, text: 'Foreign card fee: 1.5%' }],
    };
    // @ts-expect-error merchant figures are not part of the buyer view
    expect(pricing.merchant_net).toBeUndefined();
  });
});
