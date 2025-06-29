"use client";

import InputText from "@/components/InputText";
import EmailIcon from "public/auth/mail-icon.svg";
import LockIcon from "public/auth/lock-icon.svg";
import Button from "@/components/Button";
import { useEffect, useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { googleRegister, registerUser } from "@/services/Api";
import useFetch from "@/hooks/useFetch";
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

const registerSchema = z
  .object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6),
  })
  .refine((val) => val.password === val.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

const SignUpPage = () => {
  const [checked, setChecked] = useState(false);
  const [mounted, setMounted] = useState(false);

  const {
    handleSubmit,
    watch,
    register,
    formState: { errors },
    setValue,
    trigger,
    setError,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const { theme, resolvedTheme } = useTheme();

  const { fetch: registerFetch, loading } = useFetch(registerUser, false, {
    toastOnError: true,
  });

  const { fetch: googleRegisterFetch, loading: googleLoading } = useFetch(
    googleRegister,
    false,
    {
      toastOnError: true,
    }
  );

  const router = useRouter();
  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  const onSubmit: SubmitHandler<RegisterFormData> = async (data) => {
    await registerFetch(data)
      .then((resp) => {
        localStorage.setItem("email", data.email);
        localStorage.setItem("token", resp.token);
        toast.success(
          "Account created successfully. Please check your email to activate your account."
        );
        router.replace("/");
      })
      .catch((error) => {
        const err = error.err;
        if (typeof err.response.data === "object") {
          for (const key in err.response.data) {
            if (Object.prototype.hasOwnProperty.call(data, key)) {
              setError(key as keyof RegisterFormData, {
                type: "server",
                message: err.response.data[key],
              });
            }
          }
        }
      });
  };

  const onGoogleLogin = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    try {
      const url = await googleRegisterFetch();
      window.location.assign(url);
    } catch {
      toast.error("Failed to start Google sign-in.");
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
          "bg-white/75 dark:bg-dark-200 p-3.5 rounded-[10px] border mt-11",
          "backdrop-blur-20 shadow-auth-shadow dark:shadow-auth-dark-shadow dark:border-border-dark-300"
        )}
      >
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-base text-center leading-5 font-semibold">
              Welcome
            </h1>
            <TextXs className="text-center mt-2 text-textLightGrey">
              Start using proxies
            </TextXs>
          </div>
          <LoginWithGoogle
            loading={googleLoading}
            title="Sign up with Google"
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
          placeholder="Your email"
          className="mt-2"
        />

        <PasswordInput
          error={!!errors.password?.message}
          description={errors.password?.message}
          allocateSpaceForDescription
          value={values.password}
          {...register("password")}
          onChange={({ target: { value } }) => {
            setValue("password", value);
            trigger("password");
          }}
          startAdornment={<LockIcon />}
          label="Password"
          placeholder="Enter your password"
          className="mt-2"
        />

        <PasswordInput
          error={!!errors.confirmPassword?.message}
          description={errors.confirmPassword?.message}
          allocateSpaceForDescription
          value={values.confirmPassword}
          {...register("confirmPassword")}
          onChange={({ target: { value } }) => {
            setValue("confirmPassword", value);
            trigger("confirmPassword");
          }}
          startAdornment={<LockIcon />}
          label="Confirm Password"
          placeholder="Confirm your password"
          className="mt-2"
        />

        <div className="flex items-center mt-2 gap-2.5">
          {/* TODO: Customize checkbox to match design */}
          <input
            id="remember"
            type="checkbox"
            checked={checked}
            onChange={() => setChecked((checked) => !checked)}
          />
          <label
            htmlFor="remember"
            className="text-sm font-medium cursor-pointer"
          >
            Remember me
          </label>
        </div>

        <Button
          variant="primaryBig"
          type="submit"
          className="w-full mt-1"
          loading={loading}
        >
          Sign Up
        </Button>
      </form>

      <TextXs className="text-center text-textLightGrey dark:text-[#b1b1b1] mt-3.5">
        Already have an account?{" "}
        <Link href={"/sign-in"} className="text-lightBlue">
          Sign In
        </Link>
      </TextXs>
    </div>
  );
};
export default SignUpPage;
