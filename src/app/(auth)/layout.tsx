import React from "react";
import LogoIcon from "public/Logo-black.svg";

const AuthLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-auth-bg bg-cover bg-no-repeat bg-center">
      <LogoIcon />

      <main className="max-w-layout w-full mx-auto mt-11">{children}</main>
    </div>
  );
};
export default AuthLayout;
