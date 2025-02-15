import DesktopSidebar from "@/components/DesktopSidebar";
import React from "react";

const DashboardLayout: React.FC<{ children?: React.ReactNode }> = async ({
  children,
}) => {
  return (
    <div className="bg-white flex flex-col w-full h-screen text-black">
      <div className="flex overflow-hidden">
        <DesktopSidebar />
        <main className="grow p-5 overflow-y-auto pb-20 lg:pb-0 max-h-[100vh_+_77px] lg:max-h-[100vh_-_77px]">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
