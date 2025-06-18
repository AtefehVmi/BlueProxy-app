"use client";

import InputText from "@/components/InputText";
import EmailIcon from "public/auth/mail-icon.svg";
import LockIcon from "public/auth/lock-icon.svg";
import Button from "@/components/Button";
import { useEffect, useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import useFetch from "@/hooks/useFetch";
import { getUser, googleLogin, login } from "@/services/Api";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import LoginWithGoogle from "@/components/LoginWithGoogle";
import TextXs from "@/components/Typography/TextXs";
import TextSm from "@/components/Typography/TextSm";
import PasswordInput from "@/components/PasswordInput";
import LogoIcon from "public/Logo-black.svg";
import DarkLogoIcon from "public/auth-logo-dark.svg";
import { useTheme } from "next-themes";
import cn from "@/utils/cn";
// import { parseAsString, useQueryStates } from "nuqs";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().nonempty("Password is Required!"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const SignInPage = () => {
  const [checked, setChecked] = useState(false);
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const {
    watch,
    handleSubmit,
    register,
    trigger,
    setValue,
    formState: { errors },
    reset,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });
  // const [{ state, code, error }] = useQueryStates({
  //   state: parseAsString.withDefault(""),
  //   code: parseAsString.withDefault(""),
  //   error: parseAsString.withDefault(""),
  // });

  const { loading, fetch: loginFetch } = useFetch(login, false, {
    toastOnError: true,
  });

  const { data: user } = useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: () => getUser(),
  });

  const { loading: googleLoading, fetch: oauthFetch } = useFetch(
    googleLogin,
    false,
    { toastOnError: true }
  );

  const router = useRouter();
  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  const onSubmit: SubmitHandler<LoginFormData> = async (data) => {
    try {
      const payload = {
        email: data.email,
        password: data.password,
      };

      const res = await loginFetch(payload);
      localStorage.setItem("accessToken", res.accessToken);

      toast.success("Logged in successfully!");
      router.replace("/");
      reset();
    } catch (error) {
      console.log("failed", error);
    }
  };

  const onGoogleLogin = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    try {
      const payload = {
        // code: code,
        // error: error,
        // state: state,
        campaign_source: user?.campaign_source ?? "",
      };
      oauthFetch(payload).then((resp) => {
        toast.success("you're being redirected...");
        router.push(resp.url);
      });
    } catch (error) {
      console.log("failed", error);
    }
  };

  const values = watch();
  return (
    <div className="pb-10">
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
          <div>
            <h1 className="text-base text-center leading-5 font-semibold">
              Welcome Back
            </h1>
            <TextXs className="text-center font-medium mt-2 text-textLightGrey">
              Good to see you again
            </TextXs>
          </div>

          <LoginWithGoogle
            loading={googleLoading}
            title="Sign in with Google"
            onSubmit={onGoogleLogin}
          />
        </div>

        <div className="mt-8">
          <div className="flex items-center gap-3">
            <span className="bg-textLightGrey dark:bg-dark-300 h-px w-full"></span>
            <TextSm className="text-textLightGrey">OR</TextSm>
            <span className="bg-textLightGrey dark:bg-dark-300 h-px w-full"></span>
          </div>
        </div>

        <InputText
          error={!!errors.email?.message}
          description={errors.email?.message}
          allocateSpaceForDescription
          value={values.email}
          {...register("email")}
          onChange={({ target: { value } }) => {
            setValue("email", value);
            trigger("email");
          }}
          startAdornment={<EmailIcon />}
          label="Email"
          placeholder="Enter your email"
          className="mt-3"
        />

        <PasswordInput
          error={!!errors.password?.message}
          description={errors.password?.message}
          allocateSpaceForDescription
          value={values.password}
          labelAdorment={
            <Link href="/forgot-password" className="hover:underline">
              Forgot password?
            </Link>
          }
          {...register("password")}
          onChange={({ target: { value } }) => {
            setValue("password", value);
            trigger("password");
          }}
          startAdornment={<LockIcon />}
          label="Password"
          placeholder="Enter your password"
          className="mt-3"
        />

        <div className="flex items-center mt-5 gap-2.5">
          {/* TODO: Customize checkbox to match design */}
          <input
            id="remember"
            type="checkbox"
            checked={checked}
            onChange={() => setChecked((checked) => !checked)}
          />
          <label
            htmlFor="remember"
            className="font-medium text-sm cursor-pointer"
          >
            Remember me
          </label>
        </div>

        <Button
          variant="primaryBig"
          className="w-full mt-3"
          type="submit"
          loading={loading}
        >
          Sign In
        </Button>
      </form>

      <TextXs className="text-center text-textLightGrey dark:text-[#b1b1b1] mt-3.5">
        Don&apos;t have an account?{" "}
        <Link href={"/sign-up"} className="text-lightBlue">
          Sign Up
        </Link>
      </TextXs>
    </div>
  );
};
export default SignInPage;
