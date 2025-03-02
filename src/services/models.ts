/* eslint-disable @typescript-eslint/no-explicit-any */
type UserObject = {
  admin: number;
  balance: number;
  ban: number;
  campaign_source: string | null;
  country: string;
  created_at: string;
  datacenter_orders: any[];
  email: string;
  email_verified_at: string | null;
  first_name: string;
  id: number;
  isp_orders: any[];
  last_login_at: string;
  last_name: string;
  profile_pic: string | null;
  sneaker_orders: any[];
  social_id: string | null;
  social_type: string | null;
  updated_at: string;
};

export type User = {
  user: UserObject;
};

export type PremiumResiPrice = { plan: string; price: string };

type IspPrice = {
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
  updated_at: string;
};

export type Locations = Location[];
