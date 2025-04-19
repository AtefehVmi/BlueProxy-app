import DesktopSidebar from "@/components/DesktopSidebar";
import Footer from "@/components/Footer";
import MobileNavbar from "@/components/navbar/MobileNavbar";
import React from "react";

const DashboardLayout: React.FC<{ children?: React.ReactNode }> = async ({
  children,
}) => {
  return (
    <div className="lg:bg-[#F4F4F5] dark:bg-dark flex flex-col w-full h-screen text-foreground">
      <div className="flex overflow-hidden h-full">
        <DesktopSidebar className="hidden lg:block" />
        <div className="bg-white dark:bg-dark-200 mt-0 lg:mt-9 mb-0 lg:mb-6 lg:mr-5 lg:rounded-10 w-full overflow-y-auto flex flex-col">
          <MobileNavbar className="block lg:hidden" />
          <main className="grow mt-8 lg:mt-14 mx-5 lg:mx-6 1700:mx-12">
            {children}
          </main>
          <Footer className="flex justify-end mx-11 mt-16 mb-3.5" />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
