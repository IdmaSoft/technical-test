const pesos = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

/** Shows an amount in cents as Colombian pesos, for example `$ 38.000`. */
export function formatMoney(amountInCents: number): string {
  return pesos.format(amountInCents / 100);
}
