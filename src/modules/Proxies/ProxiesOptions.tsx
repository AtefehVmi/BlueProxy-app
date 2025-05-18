import React, { useEffect, useRef } from "react";
import DotsIcon from "public/icons/menu-dots.svg";
import useDisclosure from "@/hooks/useDisclosure";
import ExtendConfirmation from "./ExtendConfirmation";
import { InvoicesProps } from "@/services/models";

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

  const handleExtend = () => {
    if (data) {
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
    <div ref={menuRef} className="relative inline-block text-left">
      <button
        onClick={onToggle}
        className="text-[#474747] dark:text-foreground px-1"
      >
        <DotsIcon />
      </button>
      {isOpen && (
        <div className="absolute -left-5 ml-2 mt-2 w-24 rounded-md shadow bg-white dark:bg-neutral-800 z-10">
          <button
            className="px-2 py-2 w-full text-sm text-[#474747] rounded-md dark:text-white cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-700"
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
