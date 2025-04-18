export function getDiscountNumber(quantity: string | number): number {
  const q = typeof quantity === "string" ? parseInt(quantity) : quantity;
  if (q >= 100) return 35;
  if (q >= 50) return 20;
  if (q >= 25) return 15;
  if (q >= 10) return 10;
  if (q >= 5) return 5;
  return 0;
}
