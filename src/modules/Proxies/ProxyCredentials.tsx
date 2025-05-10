"use client";
import Card from "@/components/Card";
import React, { useEffect, useState } from "react";

import HostIcon from "public/icons/network.svg";
import PortIcon from "public/icons/port.svg";
import UserIcon from "public/icons/user.svg";
import PasswordIcon from "public/icons/password.svg";

import styles from "./ProxyCredentials.module.css";
import cn from "@/utils/cn";
import Button from "@/components/Button";
import CopyButton from "@/components/CopyButton";
import Loader from "@/components/Loader";
import useDisclosure from "@/hooks/useDisclosure";
import CredentialChangeModal from "./CredentialChangeModal";

interface ProxyCredentialsProps {
  format?: string;
  proxies?: string[];
  isLoading: boolean;
}

const ProxyCredentials = ({
  format,
  proxies,
  isLoading,
}: ProxyCredentialsProps) => {
  const [hostname, setHostname] = useState("");
  const [port, setPort] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { isOpen, onOpen, onClose } = useDisclosure();

  const credentialDetails = [
    {
      icon: <HostIcon />,
      title: "Hostname",
      value: hostname,
    },
    {
      icon: <PortIcon />,
      title: "Port",
      value: port,
    },
    {
      icon: <UserIcon />,
      title: "Username",
      value: username,
    },
    {
      icon: <PasswordIcon />,
      title: "Password",
      value: password,
      canChange: true,
    },
  ];

  const hasProxies = !isLoading && (proxies?.length ?? 0) > 0;

  const extract = () => {
    if (!Array.isArray(proxies) || proxies.length === 0) {
      return;
    }
    let parts;
    const input = proxies[0];

    switch (format) {
      case "1":
        parts = input.split(":");
        setHostname(parts[0]);
        setPort(parts[1]);
        setUsername(parts[2]);
        setPassword(parts[3]);
        break;
      case "2":
        parts = [
          ...input.split("@")[0].split(":"),
          ...input.split("@")[1].split(":"),
        ];
        setHostname(parts[0]);
        setPort(parts[1]);
        setUsername(parts[2]);
        setPassword(parts[3]);
        break;
      case "3":
        parts = input.split(":");
        setUsername(parts[0]);
        setPassword(parts[1]);
        setHostname(parts[2]);
        setPort(parts[3]);
        break;
      case "4":
        parts = [
          ...input.split("@")[0].split(":"),
          ...input.split("@")[1].split(":"),
        ];
        setUsername(parts[0]);
        setPassword(parts[1]);
        setHostname(parts[2]);
        setPort(parts[3]);
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    extract();
  }, [proxies]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 1420:gap-4">
      {credentialDetails.map((detail) => (
        <Card
          key={detail.title}
          className={cn(
            "!bg-grey2 dark:!bg-dark-200 flex flex-col gap-7",
            styles.card
          )}
        >
          <div className="flex justify-between">
            <div className="flex gap-2.5 font-semibold text-[#B1B1B1] dark:text-white/50 items-center text-xs">
              {detail.icon}
              {detail.title}
            </div>
            <CopyButton
              value={detail.value}
              className={cn(
                "text-[#B1B1B1] rounded-lg bg-grey2 hover:bg-gray-200 dark:bg-dark-300 dark:hover:bg-dark-300/70 px-2 py-2 cursor-pointer",
                "border border-borderGrey dark:border-border-dark-300"
              )}
            />
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-0 1420:gap-1.5 1700:gap-0 justify-between">
            {isLoading ? (
              <Loader />
            ) : (
              <div className="flex gap-1">
                <p className="text-xl font-semibold break">
                  {!isLoading && proxies?.length === 0 ? "N/A" : detail.value}
                </p>
              </div>
            )}
            {detail.canChange && hasProxies && (
              <Button onClick={onOpen} className="1420:w-full 1700:w-auto">
                Change
              </Button>
            )}
          </div>
        </Card>
      ))}
      <CredentialChangeModal
        isOpen={isOpen}
        handleClose={onClose}
        data={{ password: password }}
      />
    </div>
  );
};

export default ProxyCredentials;
