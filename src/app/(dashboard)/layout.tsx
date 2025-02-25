import DesktopSidebar from "@/components/DesktopSidebar";
import Footer from "@/components/Footer";
import React from "react";

const DashboardLayout: React.FC<{ children?: React.ReactNode }> = async ({
  children,
}) => {
  return (
    <div className="bg-[#F4F4F5] flex flex-col w-full h-screen text-black">
      <div className="flex overflow-hidden h-full">
        <DesktopSidebar />
        <div className="bg-white mt-9 mb-6 mr-5 rounded-10 w-full overflow-y-auto">
          <main className="grow mt-14 mx-5 lg:mx-12">{children}</main>
          <Footer className="flex justify-end mx-11 mt-16 mb-3.5" />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
