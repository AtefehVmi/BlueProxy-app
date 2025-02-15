"use client";

import InputText from "@/components/InputText";
import EmailIcon from "public/auth/mail-icon.svg";
import LockIcon from "public/auth/lock-icon.svg";
import EyeIcon from "public/auth/eye-off.svg";
import Button from "@/components/Button";
import cn from "@/utils/cn";
import { useState } from "react";

const SignUpPage = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div>
      <div className="bg-white/75  backdrop-blur-20 shadow-auth-shadow p-3.5 rounded-[10px] border">
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-base text-center leading-5 font-semibold">
              Welcome
            </h1>
            <p className="text-xs leading-4 text-center font-medium mt-2 text-textLightGrey">
              Start using proxies
            </p>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex items-center gap-3">
            <span className="bg-textLightGrey h-px w-full"></span>
            <p className="text-textLightGrey font-medium text-xxs">OR</p>
            <span className="bg-textLightGrey h-px w-full"></span>
          </div>
        </div>

        <InputText
          startAdornment={<EmailIcon />}
          label="Email"
          placeholder="magiq@mireon.net"
          className="mt-5"
        />

        <InputText
          startAdornment={<LockIcon />}
          endAdornment={<EyeIcon />}
          label="Password"
          placeholder="Enter your password"
          className="mt-5"
        />

        <InputText
          startAdornment={<LockIcon />}
          endAdornment={<EyeIcon />}
          label="Confirm Password"
          placeholder="Confirm your password"
          className="mt-5"
        />

        <div className="flex items-center mt-5 gap-2.5">
          <input
            id="remember"
            type="checkbox"
            checked={checked}
            onChange={() => setChecked((checked) => !checked)}
            className={cn(
              "appearance-none h-2.5 w-2.5 bg-grey2",
              "rounded-sm border border-borderGrey2 checked:bg-blue-500 cursor-pointer shadow-checkbox-inset"
            )}
          />
          <label
            htmlFor="remember"
            className="text-xs leading-4 font-medium cursor-pointer"
          >
            Remember me
          </label>
        </div>

        <Button className="w-full mt-5">Sign Up</Button>
      </div>

      <div className="text-center font-medium text-xs leading-4 text-textLightGrey mt-3.5">
        Already have an account? <span className="text-lightBlue">Sign In</span>
      </div>
    </div>
  );
};
export default SignUpPage;
