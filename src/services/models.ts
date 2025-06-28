// type UserObject = {
//   admin: number;
//   balance: number;
//   ban: number;
//   campaign_source: string | null;
//   country: string;
//   created_at: string;
//   datacenter_orders: any[];
//   email: string;
//   email_verified_at: string | null;
//   first_name: string;
//   id: number;
//   isp_orders: any[];
//   last_login_at: string;
//   last_name: string;
//   profile_pic: string | null;
//   sneaker_orders: any[];
//   social_id: string | null;
//   social_type: string | null;
//   updated_at: string;
// };

export type User = {
  email: string;
  balance: string;
  campaign_source: string | null;
  is_active: boolean;
  date_joined: string;
  email_verified: boolean;
  purchase_count: number;
  total_spent: string | null | number;
  last_login: string;
};

export type PremiumResiPrice = { plan: string; price: string };

export type IspPrice = {
  plan: string;
  product_id: number;
  plan_id: number;
  min_qty: number;
  price: string;
};

export type IspPrices = IspPrice[];

type Location = {
  code: string | null;
  created_at: string;
  id: number;
  iproyal_id: number;
  name: string;
  proxy_type_id: number;
  out_of_stock: boolean;
  updated_at: string;
};

export type TrialStatusResponse = {
  used_trial: boolean;
  is_redeemed: boolean;
  trial_code: string | null;
};

export type Locations = { locations: Location[] };

export interface InvoicesProps {
  id: number;
  payment_id: string;
  proxy_id: number;
  gbs: number;
  total_amount: number;
  status: string;
  auto_renew: boolean;
  created: string;
  location?: string;
  expire: string;
  days?: string;
  quantity?: number;
  proxies?: any[];
}

export interface InvoicesData {
  items: InvoicesProps[];
}

export interface Invoices {
  data: never[];
  residential: InvoicesProps[];
  datacenter: InvoicesProps[];
  isp: InvoicesProps[];
  sneaker: InvoicesProps[];
  topup: InvoicesProps[];
}

export interface CityOption {
  code: string;
  name: string;
}

export interface State {
  name: string;
  cities: CityOption[];
}

export interface Country {
  code: string;
  name: string;
}

interface City {
  name: string;
  code: string;
}

interface ResiState {
  name: string;
  code: string;
  cities?: City[];
}

export interface ResiStates {
  codee: string;
  name: string;
  states: ResiState[];
}

export interface ForgetPasswordResponse {
  email: string;
}

export interface ResTimeResponse {
  average_response_time: number;
}

export interface UsedGbResponse {
  availableTraffic: number;
  password: string;
  username: string;
  usedTraffic: number;
}

export type Usage = {
  bytes: number;
  total_requests: number;
  timestamp: string;
};

export interface UsageChange {
  span: "month" | "day" | "week";
  usage: Usage[];
}
