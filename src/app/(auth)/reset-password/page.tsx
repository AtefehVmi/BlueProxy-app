"use client";

import InputText from "@/components/InputText";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import EmailIcon from "public/auth/mail-icon.svg";
import { SubmitHandler, useForm } from "react-hook-form";
import Button from "@/components/Button";
import TextXs from "@/components/Typography/TextXs";
import Link from "next/link";
import { ResetPassword } from "@/services/Api";
import { toast } from "react-toastify";
import useFetch from "@/hooks/useFetch";
import { useRouter, useSearchParams } from "next/navigation";
import LogoIcon from "public/Logo-black.svg";
import DarkLogoIcon from "public/auth-logo-dark.svg";
import { useTheme } from "next-themes";
import cn from "@/utils/cn";
import { useEffect, useState } from "react";
// import { Turnstile } from "@marsidev/react-turnstile";

const changePassSchema = z
  .object({
    password: z.string().nonempty("Password is Required!"),
    confirm_password: z.string().nonempty("Confirm Password is Required!"),
    // captcha: z.string().nonempty("Captcha verification failed"),
  })
  .refine((data) => data.password === data.confirm_password, {
    path: ["confirm_password"],
    message: "Passwords do not match",
  });

type ResetPassData = z.infer<typeof changePassSchema>;

const ForgotPass = () => {
  const { fetch: resetPassFetch, loading } = useFetch(ResetPassword, false, {
    toastOnError: true,
  });

  const router = useRouter();
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const {
    watch,
    handleSubmit,
    register,
    trigger,
    setValue,
    formState: { errors },
    reset,
  } = useForm<ResetPassData>({
    resolver: zodResolver(changePassSchema),
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!token) {
      toast.error("Invalid or missing token.");
      router.replace("/sign-in");
    }
  }, [token]);

  const currentTheme = resolvedTheme || theme;

  function generateCaptcha(length = 6) {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    return Array.from(
      { length },
      () => chars[Math.floor(Math.random() * chars.length)]
    ).join("");
  }

  const onSubmit: SubmitHandler<ResetPassData> = async (data) => {
    try {
      const payload = {
        password: data.password,
        captcha: generateCaptcha(),
        // captcha: data.captcha,
        token,
      };

      const res = await resetPassFetch(payload);
      localStorage.setItem("accessToken", res.accessToken);

      toast.success("Successfull! please chack your email.");
      router.replace("/sign-in");
      reset();
    } catch (error) {
      console.log("failed", error);
    }
  };

  const values = watch();

  return (
    <div>
      <div className="flex items-center justify-center">
        {mounted ? (
          currentTheme === "dark" ? (
            <DarkLogoIcon />
          ) : (
            <LogoIcon />
          )
        ) : null}
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className={cn(
          "bg-white/75 dark:bg-dark-200 p-3.5 rounded-10 border mt-11",
          "backdrop-blur-20 shadow-auth-shadow dark:shadow-auth-dark-shadow dark:border-border-dark-300"
        )}
      >
        <div className="flex flex-col gap-4">
          <h1 className="text-base text-center leading-5 font-semibold">
            Reset password
          </h1>

          <div>
            <InputText
              error={!!errors.password?.message}
              description={errors.password?.message}
              allocateSpaceForDescription
              value={values.password}
              {...register("password")}
              onChange={({ target: { value } }) => {
                setValue("password", value);
                trigger("password");
              }}
              startAdornment={<EmailIcon />}
              label="New Password"
              placeholder="Enter your new Password"
              className="mt-5"
            />

            <InputText
              error={!!errors.confirm_password?.message}
              description={errors.confirm_password?.message}
              allocateSpaceForDescription
              value={values.confirm_password}
              {...register("confirm_password")}
              onChange={({ target: { value } }) => {
                setValue("confirm_password", value);
                trigger("confirm_password");
              }}
              startAdornment={<EmailIcon />}
              label="Confirm New Password"
              placeholder="Confirm your new Password"
              className="mt-5"
            />

            {/* <Turnstile
              {...register("captcha")}
              siteKey={process.env.NEXT_PUBLIC_CAPTCHA_SITEKEY!}
              onSuccess={(token: any) => setValue("captcha", token)}
              options={{
                size: "invisible",
              }}
            /> */}

            <Button variant="primaryBig" className="w-full" loading={loading}>
              Update
            </Button>
          </div>
        </div>
      </form>

      <TextXs className="text-center text-textLightGrey dark:text-[#b1b1b1] mt-3.5">
        back to{" "}
        <Link href={"/sign-in"} className="text-lightBlue">
          Sign In
        </Link>
      </TextXs>
    </div>
  );
};
export default ForgotPass;
