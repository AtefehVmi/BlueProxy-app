import React from "react";

const AuthLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-auth-bg dark:bg-auth-bg-dark bg-cover bg-no-repeat bg-center">
      <main className="max-w-layout w-full mx-auto mt-11">{children}</main>
    </div>
  );
};
export default AuthLayout;
