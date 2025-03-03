export type PackageData = {
  traffic: number;
  volumeDiscount: number;
  pricePerGB: number;
  totalPrice: number;
  action: string;
};

export type HistoryData = {
  duration: string;
  location: string;
  remaining: string;
  quantity: number;
  status: string;
  date: string;
  autoRenew: boolean;
  order: string;
};

export type InvoicesData = {
  id: number;
  amount: string;
  days: string;
  status: string;
  created_at: string;
};
