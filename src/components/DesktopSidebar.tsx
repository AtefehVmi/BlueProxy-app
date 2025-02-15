import cn from "@/utils/cn";
import SidebarContent from "./sidebar/SidebarContent";

const DesktopSidebar = () => {
  return (
    <div className={cn("max-w-[20rem] w-full overflow-hidden bg-[#F4F4F5]")}>
      <div className="h-screen">
        <SidebarContent />
      </div>
    </div>
  );
};
export default DesktopSidebar;
