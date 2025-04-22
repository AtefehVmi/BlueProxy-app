import DesktopSidebar from "@/components/DesktopSidebar";
import Footer from "@/components/Footer";
import MobileNavbar from "@/components/navbar/MobileNavbar";
import cn from "@/utils/cn";
import React from "react";

const DashboardLayout: React.FC<{ children?: React.ReactNode }> = async ({
  children,
}) => {
  return (
    <div className="lg:bg-[#F4F4F5] dark:bg-dark flex flex-col w-full h-screen text-foreground">
      <div className="flex overflow-hidden h-full">
        <DesktopSidebar className="hidden lg:block" />
        <div
          className={cn(
            "bg-white dark:bg-dark-200 lg:rounded-10 w-full overflow-y-auto flex flex-col",
            "mt-0 lg:mt-5 lg:mb-5 1700:mt-9 mb-0 1700:mb-6 lg:mr-5 "
          )}
        >
          <MobileNavbar className="block lg:hidden" />
          <main className="grow mt-8 1420:mt-10 1700:mt-14 mx-5 lg:mx-6 1700:mx-12">
            {children}
          </main>
          <Footer className="flex justify-end mx-11 mt-16 mb-3.5" />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
