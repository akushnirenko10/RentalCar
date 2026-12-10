export default function getPrices(min: number, max: number, step: number = 10) {
  const prices = [];
  for (let price = min; price <= max; price += step) {
    prices.push(price);
  }
  return prices;
}
