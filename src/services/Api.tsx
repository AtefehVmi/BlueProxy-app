import { createAppErrorMessage } from "@/utils/createAppErrorMessage";
import { isServer } from "@/utils/isServer";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Country,
  Invoices,
  IspPrices,
  Locations,
  PremiumResiPrice,
  ResTimeResponse,
  TrialStatusResponse,
  UsageChange,
  UsedGbResponse,
  User,
} from "./models";
import { ProductsData } from "@/constants/types";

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
      const cookies = await import("next/headers");
      const headers = await cookies.headers();
      config.headers.Cookie = headers.get("Cookie");
    } else {
      const token = localStorage.getItem("accessToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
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
    if (response.status === 401) {
      // Token expired or unauthorized, log out the user
      localStorage.removeItem("accessToken");
      location.replace("/sign-in");
    }
    if (response.status === 500) {
      toast.error("Something unexpected happened");
    }
    return response.data;
  },
  function (error) {
    if (error.response?.status === 401) {
      localStorage.removeItem("accessToken");
      location.replace("/sign-in");
    }
    error.appError = createAppErrorMessage(error);
    return Promise.reject(error);
  }
);

// Auth functions

export async function registerUser(payload: {
  email: string;
  password: string;
  confirm_password: string;
  campaign?: string;
}): Promise<any> {
  return await instance.post("auth/register", payload);
}

export async function login(payload: {
  email: string;
  password: string;
}): Promise<any> {
  return await instance.post("auth/login", payload);
}

export async function googleLogin(): Promise<any> {
  return await instance.get("auth/google");
}

export async function forgetPassword(payload: { email: string }): Promise<any> {
  return await instance.post("auth/forgot-password", payload);
}

export async function ResetPassword(payload: {
  password: string;
  confirm_password: string;
  code: string;
}): Promise<any> {
  return await instance.post("auth/reset-password", payload);
}

export async function getUser(): Promise<User> {
  return await instance.get("auth/user");
}

export async function getProducts(): Promise<ProductsData> {
  return await instance.get("dashboard");
}

export async function logout() {
  const resp = await instance.post("auth/logout");
  localStorage.removeItem("accessToken");
  window.location.href = "/";
  return resp;
}

export async function getTopUpLink(payload: {
  amount: string | number;
  payment_method: "cryptomus" | "stripe";
}): Promise<any> {
  // No, "balace" is NOT a typo...
  return await instance.post("balance/add-balace", payload);
}

export async function getPremiumResiPricing(): Promise<PremiumResiPrice[]> {
  return await instance.get("proxy/premium-resi/prices");
}

export async function createPremiumResiOrder(payload: {
  bandwidth: string;
  coupon: string;
}) {
  return await instance.post("proxy/premium-resi/create-order", payload);
}

export async function getIspPricing(): Promise<IspPrices> {
  return await instance.get("proxy/isp/prices");
}

export async function createIspOrder(payload: {
  click: boolean;
  plan_name: string;
  location_id: string;
  location_name: string;
  qty: number;
  coupon: string;
}) {
  return await instance.post("proxy/isp/create-order", payload);
}

export async function extendOrder(type: string, id: number, plan_id?: number) {
  return await instance.post(`proxy/${type}/extend-order`, {
    order_id: id,
    plan_id,
  });
}

export async function toggleExtend(id: number, auto_extend: boolean) {
  return await instance.post(`invoices/toggle-extend`, {
    order_id: id,
    auto_extend,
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

export async function getCountriesNew(product: number): Promise<Locations> {
  return await instance.get(`${product}/countries`);
}

export async function getResidentialCountries(): Promise<Country[]> {
  return await instance.get("proxy/premium-resi/countries", {
    params: {
      type_id: 1,
    },
  });
}

export async function getInvoicesData(
  active: boolean = true,
  count: string | number = 10,
  current: string | number = 0
): Promise<Invoices> {
  return await instance.get("invoices", {
    params: { active, count: count ?? 10, current: current ?? 0 },
  });
}

export async function checkCoupon(code: string): Promise<any> {
  return await instance.get("balance/coupon", { params: { code } });
}

export async function residentialGenerator(
  country: string = "ae",
  type: string = "rotating",
  port: string = "https",
  format: number = 1,
  qty: number = 1,
  ttl_time: number = 0
): Promise<string[]> {
  return await instance.get("proxy/premium-resi/generator", {
    params: {
      country,
      type,
      port,
      format,
      qty,
      ttl_time,
    },
  });
}

export async function changeResidentialCredentials(password: string) {
  return await instance.post("/proxy/premium-resi/change-credentials", {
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
  return await instance.get("proxy/premium-resi/usage", {
    params: { span },
  });
}

export async function getUsageChange(span: string): Promise<UsageChange> {
  return await instance.get("proxy/premium-resi/usage-series", {
    params: { span },
  });
}

export async function getResTime(span?: string): Promise<ResTimeResponse> {
  return await instance.get("proxy/premium-resi/response-time", {
    params: { span },
  });
}

export async function getTrialDetails(): Promise<TrialStatusResponse> {
  return await instance.get("trial/details");
}

export async function confirmEmail(code: string): Promise<object> {
  return await instance.post(`auth/verify`, { code });
}

export async function resendVerification(): Promise<object> {
  return await instance.post(`auth/resend-verification`);
}
