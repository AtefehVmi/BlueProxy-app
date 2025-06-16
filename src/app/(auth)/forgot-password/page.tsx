"use client";

import InputText from "@/components/InputText";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import EmailIcon from "public/auth/mail-icon.svg";
import { SubmitHandler, useForm } from "react-hook-form";
import Button from "@/components/Button";
import TextXs from "@/components/Typography/TextXs";
import Link from "next/link";
import { forgetPassword } from "@/services/Api";
import { toast } from "react-toastify";
import useFetch from "@/hooks/useFetch";
import { useRouter } from "next/navigation";
import LogoIcon from "public/Logo-black.svg";
import DarkLogoIcon from "public/auth-logo-dark.svg";
import { useTheme } from "next-themes";
import cn from "@/utils/cn";
import { useEffect, useState } from "react";
import { clientStorage } from "@/utils/clientStorage";

const changePassSchema = z.object({
  email: z.string().email("Email must be a valid email address"),
});

type ForgetEmailData = z.infer<typeof changePassSchema>;

const ForgotPass = () => {
  const { fetch: forgetPassFetch, loading } = useFetch(forgetPassword, false, {
    toastOnError: true,
  });

  const router = useRouter();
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
  } = useForm<ForgetEmailData>({
    resolver: zodResolver(changePassSchema),
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  const onSubmit: SubmitHandler<ForgetEmailData> = async (data) => {
    const token = clientStorage.getToken();

    try {
      const payload = {
        email: data.email,
        token: token,
      };

      const res = await forgetPassFetch(payload);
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
            Forgot your password?
          </h1>

          <div>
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
              className="mt-5"
            />

            <Button variant="primaryBig" className="w-full" loading={loading}>
              Reset password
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
