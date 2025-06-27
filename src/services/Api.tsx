import { createAppErrorMessage } from "@/utils/createAppErrorMessage";
import { isServer } from "@/utils/isServer";
import axios from "axios";
import {
  Country,
  Invoices,
  IspPrices,
  Locations,
  PremiumResiPrice,
  ResiStates,
  ResTimeResponse,
  TrialStatusResponse,
  Usage,
  UsageChange,
  UsedGbResponse,
  User,
} from "./models";
import { ProductsData } from "@/constants/types";
import { clientStorage } from "@/utils/clientStorage";

if (typeof process.env.NEXT_PUBLIC_API_BASEURL === "undefined") {
  throw new Error("Base URL is NOT configured, please configure it.");
} else {
  if (isServer()) {
    console.log(
      `[SERVICES] Using ${process.env.NEXT_PUBLIC_API_BASEURL} as base URL`
    );
  }
}

export const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASEURL,
  withCredentials: true,
});

instance.interceptors.request.use(
  async function (config) {
    if (isServer()) {
      if (process.env.NODE_ENV === "development") {
        config.headers.Authorization = `Token ${process.env.NEXT_PUBLIC_TOKEN}`;
      }
      // see: https://github.com/vercel/next.js/issues/49757
      const cookies = await import("next/headers");
      const headers = await cookies.headers();
      config.headers.Cookie = headers.get("Cookie");
    } else {
      if (process.env.NODE_ENV === "development") {
        const token = clientStorage.getToken();
        if (token) {
          config.headers.Authorization = `Token ${process.env.NEXT_PUBLIC_TOKEN}`;
        }
      }
    }

    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  function (response) {
    return response.data;
  },
  function (error) {
    error.appError = createAppErrorMessage(error);

    return Promise.reject(error);
  }
);

// Auth functions

export async function registerUser(params: any): Promise<any> {
  const { data } = await axios.post(
    `${process.env.NEXT_PUBLIC_API_BASEURL}/user/register/`,
    {
      email: params?.email,
      password: params?.password,
    },
    {
      withCredentials: true,
    }
  );
  return data;
}

export async function login(params: any): Promise<any> {
  const { data } = await axios.post(
    `${process.env.NEXT_PUBLIC_API_BASEURL}/user/login/`,
    {
      email: params?.email,
      password: params?.password,
    },
    {
      withCredentials: true,
    }
  );
  return data;
}

export async function googleLogin(payload: {
  state: string;
  code: string;
  error: string;
  campaign_source: string;
}): Promise<any> {
  return await instance.post("user/oauth2/login/", payload);
}

export async function forgetPassword(payload: {
  email: string;
  token: string;
}): Promise<any> {
  return await instance.post("/user/forgot/", payload);
}

export async function ResetPassword(payload: {
  password: string;
  token: string;
  captcha: string;
}): Promise<any> {
  return await instance.post("/user/reset-password/", payload);
}

export async function getUser(): Promise<User> {
  return await instance.get("/user/profile/");
}

export async function getProducts(): Promise<ProductsData> {
  return await instance.get("dashboard");
}

export async function logout() {
  const resp = await instance.post("/user/logout/");
  localStorage.removeItem("accessToken");
  window.location.href = "/";
  return resp;
}

export async function getTopUpLink(payload: {
  amount: number;
  method: 2 | 1;
}): Promise<any> {
  // No, "balace" is NOT a typo...
  return await instance.post("/payment/top-up/", payload);
}

export async function getPremiumResiPricing(): Promise<PremiumResiPrice[]> {
  return await instance.get("proxy/premium-resi/prices");
}

export async function getProductss(): Promise<any> {
  return await instance.get("/core/proxies/products/");
}

export async function estimateResidentialPricing(payload: {
  quantity: number;
  coupon?: string;
}): Promise<any> {
  return await instance.post("/proxies/residential/estimate/", payload);
}

export async function purchaseResidential(payload: {
  quantity: number;
  coupon?: string;
}): Promise<any> {
  return await instance.post("/payment/residential/traffic/buy/", payload);
}

export async function getIspPricing(): Promise<IspPrices> {
  return await instance.get("proxy/isp/prices");
}

export async function createIspOrder(payload: {
  plan: string;
  location: string;
  country: string;
  quantity: number;
  coupon: string;
  product: number;
}) {
  return await instance.post("/payment/proxies/purchase/", payload);
}

export async function createOrder(payload: {
  plan: string;
  location: string;
  country: string;
  quantity: number;
  coupon: string;
  product: number;
}) {
  return await instance.post("/payment/proxies/purchase/", payload);
}

export async function extendOrder(type: string, id: number, plan_id?: number) {
  return await instance.post(`proxy/${type}/extend-order`, {
    order_id: id,
    plan_id,
  });
}

export async function toggleExtend(id: number) {
  return await instance.post(`/payment/orders/${id}/auto-renew`, {
    id: id,
  });
}

export async function getDatacenterPricing(): Promise<IspPrices> {
  return await instance.get("proxy/datacenter/prices");
}

export async function createDatacenterOrder(payload: {
  click: boolean;
  plan_name: string;
  location_id: string;
  location_name: string;
  qty: number;
  coupon: string;
}) {
  return await instance.post("proxy/datacenter/create-order", payload);
}

export async function getCountries(): Promise<Locations> {
  return await instance.get("proxy/countries", {
    params: {
      type_id: 4,
    },
  });
}

export async function getCountriesNew(id: number): Promise<Locations> {
  return await instance.get(`/core/proxies/products/${id}`);
}

export async function getResidentialCountries(): Promise<Country[]> {
  return await instance.get("/proxies/residential/countries/");
}

export async function getResidentialStates(code: string): Promise<ResiStates> {
  return await instance.get(`/proxies/residential/countries/${code}`);
}

// export async function getInvoicesData(
//   active: boolean = true,
//   count: string | number = 10,
//   current: string | number = 0
// ): Promise<Invoices> {
//   return await instance.get("invoices", {
//     params: { active, count: count ?? 10, current: current ?? 0 },
//   });
// }

export async function getInvoicesData(
  active: boolean = true,
  count: string | number = 10,
  current: string | number = 0
): Promise<Invoices> {
  return await instance.get("/payment/orders/", {
    params: { active, count: count ?? 10, current: current ?? 0 },
  });
}

export async function getUserOrdersGrouped(): Promise<any> {
  return await instance.get("/payment/orders/grouped/");
}

export async function checkCoupon(
  code: string,
  product_id: number
): Promise<any> {
  return await instance.get("/payment/coupon/", {
    params: { code, product_id },
  });
}

export async function residentialGenerator(
  country: string = "ae",
  city: string = "",
  state: string = "",
  port: string = "http|https",
  format: string = "{hostname}:{port}:{username}:{password}",
  rotation: string = "random",
  quantity: number = 1
): Promise<string[]> {
  return await instance.post("/proxies/residential/generate/", {
    country,
    city,
    state,
    port,
    format,
    rotation,
    quantity,
  });
}

export async function changeResidentialCredentials(password: string) {
  return await instance.post("/proxies/residential/credentials/", {
    password: password,
  });
}

export async function getOrderData(
  type: "isp" | "datacenter",
  id: string,
  order_id: number
): Promise<any> {
  return await instance.get(`proxy/${type}/generator`, {
    params: { order_id, id },
  });
}

export async function getUsedGb(span?: string): Promise<UsedGbResponse> {
  return await instance.get("/proxies/residential/traffic/", {
    params: { span },
  });
}

export async function getUsage(): Promise<Usage> {
  return await instance.get("/proxies/residential/usage/");
}

export async function getUsageChange(span: string): Promise<UsageChange> {
  return await instance.get("/proxies/residential/usage-series/", {
    params: { span },
  });
}

export async function getResTime(span?: string): Promise<ResTimeResponse> {
  return await instance.get("proxy/premium-resi/response-time", {
    params: { span },
  });
}

export async function getTrialDetails(): Promise<TrialStatusResponse> {
  return await instance.get("trial/details/");
}

export async function confirmEmail(code: string): Promise<object> {
  return await instance.post(`auth/verify/`, { code });
}

export async function resendVerification(): Promise<object> {
  return await instance.post(`auth/resend-verification`);
}
