import React, { useEffect, useRef } from "react";
import DotsIcon from "public/icons/menu-dots.svg";
import useDisclosure from "@/hooks/useDisclosure";
import ExtendConfirmation from "./ExtendConfirmation";
import { InvoicesProps } from "@/services/models";
import { toast } from "react-toastify";
import cn from "@/utils/cn";

const ProxiesOptions = ({
  type,
  data,
}: {
  type: string;
  data: InvoicesProps;
}) => {
  const { isOpen, onToggle, onClose } = useDisclosure();
  const {
    isOpen: modalOpen,
    onOpen: modalOnOpen,
    onClose: modalOnClose,
  } = useDisclosure();

  const menuRef = useRef<HTMLDivElement>(null);

  const isExpired = new Date() > new Date(data.expire_at);

  const handleExtend = () => {
    if (data) {
      if (isExpired) {
        return toast.error("Can't extend expired orders!");
      }
      modalOnOpen();
      onClose();
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      console.log(event.target);

      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  return (
    <div ref={menuRef} className="relative flex items-center">
      <button
        onClick={onToggle}
        className="text-[#474747] dark:text-foreground px-1"
      >
        <DotsIcon />
      </button>
      {isOpen && (
        <div className="absolute -left-5 ml-2 mt-2 w-24 rounded-md shadow bg-white dark:bg-neutral-800 z-10">
          <button
            className={cn(
              "px-2 py-2 w-full text-sm text-[#474747] rounded-md dark:text-white cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-700",
              isExpired && "cursor-not-allowed opacity-70"
            )}
            onClick={handleExtend}
          >
            Extend
          </button>
        </div>
      )}
      <ExtendConfirmation
        isOpen={modalOpen}
        handleClose={modalOnClose}
        data={data}
        type={type}
      />
    </div>
  );
};

export default ProxiesOptions;
