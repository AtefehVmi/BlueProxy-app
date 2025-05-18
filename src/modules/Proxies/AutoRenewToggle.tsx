import ToggleBox from "@/components/ToggleBox";
import useDisclosure from "@/hooks/useDisclosure";
import useFetch from "@/hooks/useFetch";
import { toggleExtend } from "@/services/Api";
import React, { useEffect } from "react";
import { toast } from "react-toastify";

const AutoRenewToggle = ({
  id,
  value,
}: {
  id: number;
  value: string | boolean;
}) => {
  const { isOpen, onToggle, setIsOpen } = useDisclosure(Boolean(value));

  const { fetch } = useFetch(toggleExtend, false, {
    toastOnError: true,
  });

  const handleToggle = () => {
    const val = isOpen;
    onToggle();
    fetch(id, !val)
      .then(() => {
        toast.success("Auto extend changed successfully.");
      })
      .catch(() => {
        setIsOpen(val);
      });
  };

  useEffect(() => {
    setIsOpen(Boolean(value));
  }, [value]);

  return <ToggleBox checked={isOpen} onChange={handleToggle} />;
};

export default AutoRenewToggle;
