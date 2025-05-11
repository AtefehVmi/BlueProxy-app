export type PackageData = {
  traffic: number;
  volumeDiscount: number;
  pricePerGB: number;
  totalPrice: number;
  recommended?: boolean;
  action: string;
};

export type ProductsData = {
  premium_residential: {
    used_gb: number;
    available_gb: number;
  };
  isp: {
    total_days: number;
    expire_date: string;
  };
  datacenter: {
    total_days: number;
    expire_date: string;
  };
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
  payment_id: string;
  proxy_id: number;
  qty: number | null;
  days?: string;
  gbs?: number;
  coupon: string | null;
  status: string;
  created_at: string;
};
