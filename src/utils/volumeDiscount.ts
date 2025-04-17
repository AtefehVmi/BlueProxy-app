import { PackageData } from "@/constants/types";

export function getDiscountNumber(quantity: string | number): number {
  const q = typeof quantity === "string" ? parseInt(quantity) : quantity;
  if (q >= 100) return 60;
  if (q >= 25) return 50;
  if (q >= 10) return 40;
  if (q >= 5) return 30;
  if (q >= 2) return 20;
  return 0;
}

export const residentialPackages: PackageData[] = [
  {
    traffic: 2,
    volumeDiscount: getDiscountNumber(2),
    pricePerGB: 4.0,
    totalPrice: 8.0,
    action: "Select",
  },
  {
    traffic: 5,
    volumeDiscount: getDiscountNumber(5),
    pricePerGB: 3.5,
    totalPrice: 17.5,
    action: "Select",
  },
  {
    traffic: 10,
    volumeDiscount: getDiscountNumber(10),
    pricePerGB: 3.0,
    totalPrice: 30.0,
    action: "Select",
  },
  {
    traffic: 25,
    volumeDiscount: getDiscountNumber(25),
    pricePerGB: 2.5,
    totalPrice: 62.5,
    action: "Select",
  },
  {
    traffic: 50,
    volumeDiscount: getDiscountNumber(50),
    pricePerGB: 2.5,
    totalPrice: 125.0,
    action: "Select",
  },
  {
    traffic: 100,
    volumeDiscount: getDiscountNumber(100),
    pricePerGB: 2.0,
    totalPrice: 200.0,
    action: "Select",
  },
];
