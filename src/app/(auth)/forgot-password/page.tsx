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

const changePassSchema = z.object({
  email: z.string().email("Email must be a valid email address"),
});

type ForgetEmailData = z.infer<typeof changePassSchema>;

const ForgotPass = () => {
  const { fetch: forgetPassFetch } = useFetch(forgetPassword, false, {
    toastOnError: true,
  });

  const router = useRouter();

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

  const onSubmit: SubmitHandler<ForgetEmailData> = async (data) => {
    try {
      const payload = {
        email: data.email,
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
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white/75 backdrop-blur-20 shadow-auth-shadow p-3.5 rounded-10 border"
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

            <Button variant="primaryBig" className="w-full">
              Reset password
            </Button>
          </div>
        </div>
      </form>

      <TextXs className="text-center text-textLightGrey mt-3.5">
        back to{" "}
        <Link href={"/sign-in"} className="text-lightBlue">
          Sign In
        </Link>
      </TextXs>
    </div>
  );
};
export default ForgotPass;
