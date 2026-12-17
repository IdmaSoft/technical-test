export interface Product {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  /** Integer amount in cents, the unit used by the payment gateway. */
  readonly priceInCents: number;
  readonly currency: 'COP';
  readonly imageUrl: string;
  /** Units that can still be sold. */
  readonly stock: number;
}
