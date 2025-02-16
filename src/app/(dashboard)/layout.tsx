import DesktopSidebar from "@/components/DesktopSidebar";
import Footer from "@/components/Footer";
import Heading from "@/components/Heading";
import React from "react";

const DashboardLayout: React.FC<{ children?: React.ReactNode }> = async ({
  children,
}) => {
  return (
    <div className="bg-[#F4F4F5] flex flex-col w-full h-screen text-black">
      <div className="flex overflow-hidden">
        <DesktopSidebar />
        <div className="bg-white mt-9 mb-6 mr-5 rounded-10 w-full">
          <Heading className="mt-14 mx-12" />
          <main className="grow overflow-y-auto max-h-screen mx-12 mt-14">
            {children}
          </main>
          <Footer className="flex justify-end mx-11" />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
