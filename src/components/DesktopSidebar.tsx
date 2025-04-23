import cn from "@/utils/cn";
import SidebarContent from "./sidebar/SidebarContent";

const DesktopSidebar = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "max-w-[16rem] 1700:max-w-[20rem] w-full overflow-hidden",
        className
      )}
    >
      <div className="h-screen">
        <SidebarContent />
      </div>
    </div>
  );
};
export default DesktopSidebar;
