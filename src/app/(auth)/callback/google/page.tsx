"use client";

import Loader from "@/components/Loader";
import { ROUTES } from "@/constants/routes";
import { instance } from "@/services/Api";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "react-toastify";

const GoogleAuthPage = () => {
  const router = useRouter();

  const onChecking = async () => {
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      };
      const resp = await instance.get(
        `auth/google/callback?${window.location.href.split("?")[1]}`,
        config
      );
      console.log(resp);

      console.log(resp.data);

      localStorage.setItem("accessToken", resp.data.accessToken);
      toast.success("Logged in successfully!");
      setTimeout(() => {
        return router.push(ROUTES.DASHBOARD);
      }, 1500);
    } catch (er) {
      console.log(er);
      /* return router.push('/auth/login') */
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await onChecking();
    };

    fetchData();
  }, []);

  return (
    <div className="flex items-center justify-center w-full">
      <Loader />
    </div>
  );
};
export default GoogleAuthPage;
