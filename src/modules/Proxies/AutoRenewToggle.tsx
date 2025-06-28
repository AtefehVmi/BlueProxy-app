import ToggleBox from "@/components/ToggleBox";
import useDisclosure from "@/hooks/useDisclosure";
import useFetch from "@/hooks/useFetch";
import { toggleExtend } from "@/services/Api";
import React, { useEffect } from "react";
import { toast } from "react-toastify";

const AutoRenewToggle = ({
  id,
  value,
  expireDate,
}: {
  id: number;
  value: string | boolean;
  expireDate: string;
}) => {
  const { isOpen, setIsOpen } = useDisclosure(Boolean(value));

  const { fetch } = useFetch(toggleExtend, false, {
    toastOnError: true,
  });

  const isExpired = new Date() > new Date(expireDate);

  const handleToggle = () => {
    if (isExpired) {
      return toast.error("Can't extend expired orders");
    }

    const newState = !isOpen;
    setIsOpen(newState);

    fetch(id, newState)
      .then(() => {
        toast.success("Auto extend changed successfully.");
      })
      .catch(() => {
        setIsOpen(!newState);
      });
  };

  useEffect(() => {
    setIsOpen(Boolean(value));
  }, [value]);

  return (
    <ToggleBox checked={isOpen} onChange={handleToggle} disabled={isExpired} />
  );
};

export default AutoRenewToggle;
