"use client";

import InputText from "@/components/InputText";
import EmailIcon from "public/auth/mail-icon.svg";
import LockIcon from "public/auth/lock-icon.svg";
import EyeIcon from "public/auth/eye-off.svg";
import Button from "@/components/Button";
import { useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { googleLogin, registerUser } from "@/services/Api";
import useFetch from "@/hooks/useFetch";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import LoginWithGoogle from "@/components/LoginWithGoogle";
import TextXs from "@/components/Typography/TextXs";
import TextSm from "@/components/Typography/TextSm";

const registerSchema = z
  .object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirm_password: z.string().min(6),
  })
  .refine((val) => val.password === val.confirm_password, {
    message: "Passwords must match",
    path: ["confirm_password"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

const SignUpPage = () => {
  const [checked, setChecked] = useState(false);
  const {
    handleSubmit,
    watch,
    register,
    formState: { errors },
    setValue,
    trigger,
    reset,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const { fetch: registerFetch } = useFetch(registerUser, false, {
    toastOnError: true,
  });

  const router = useRouter();

  const onSubmit: SubmitHandler<RegisterFormData> = async (data) => {
    try {
      const payload = {
        email: data.email,
        password: data.password,
        confirm_password: data.confirm_password,
        first_name: "Atefeh",
        last_name: "valiM",
      };

      await registerFetch(payload);
      localStorage.removeItem("accessToken");

      toast.success("Account created successfully");
      router.replace("/");
      reset();
    } catch (error) {
      console.log("failed", error);
    }
  };

  const onGoogleLogin = async () => {
    try {
      const res = await googleLogin();
      toast.success("you're being redirected...");

      setTimeout(() => {
        return router.push(res.data.url);
      }, 1500);
    } catch (error) {
      console.log("failed", error);
    }
  };

  const values = watch();

  return (
    <div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white/75 backdrop-blur-20 shadow-auth-shadow p-3.5 rounded-[10px] border"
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
            title="Sign up with Google"
            onSubmit={onGoogleLogin}
          />
        </div>

        <div className="mt-8">
          <div className="flex items-center gap-3">
            <span className="bg-textLightGrey h-px w-full"></span>
            <TextSm className="text-textLightGrey">OR</TextSm>
            <span className="bg-textLightGrey h-px w-full"></span>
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
          placeholder="magiq@mireon.net"
          className="mt-5"
        />

        <InputText
          type="password"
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
          endAdornment={<EyeIcon />}
          label="Password"
          placeholder="Enter your password"
          className="mt-5"
        />

        <InputText
          type="password"
          error={!!errors.confirm_password?.message}
          description={errors.confirm_password?.message}
          allocateSpaceForDescription
          value={values.confirm_password}
          {...register("confirm_password")}
          onChange={({ target: { value } }) => {
            setValue("confirm_password", value);
            trigger("confirm_password");
          }}
          startAdornment={<LockIcon />}
          endAdornment={<EyeIcon />}
          label="Confirm Password"
          placeholder="Confirm your password"
          className="mt-5"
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
            className="text-sm font-medium cursor-pointer"
          >
            Remember me
          </label>
        </div>

        <Button variant="primaryBig" type="submit" className="w-full mt-5">
          Sign Up
        </Button>
      </form>

      <TextXs className="text-center text-textLightGrey mt-3.5">
        Already have an account?{" "}
        <Link href={"/sign-in"} className="text-lightBlue">
          Sign In
        </Link>
      </TextXs>
    </div>
  );
};
export default SignUpPage;
