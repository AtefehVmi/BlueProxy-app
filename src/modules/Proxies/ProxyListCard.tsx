"use client";

import Button from "@/components/Button";
import Card from "@/components/Card";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import React, { useEffect, useState } from "react";
import FadeEffect from "public/Fade.png";
import DarkFadeEffect from "public/fade-dark.png";
import Image from "next/image";
import Autocomplete from "@/components/Autocomplete";

import CopyIcon from "public/icons/proxy-list-icon.svg";
import DownloadIcon from "public/icons/download.svg";
import TickIcon from "public/icons/tick-icon.svg";

import useFetch from "@/hooks/useFetch";
import { getOrderData } from "@/services/Api";
import { useSearchParams } from "next/navigation";
import Loader from "@/components/Loader";
import { toast } from "react-toastify";
import cn from "@/utils/cn";
import { useTheme } from "next-themes";

const protocolOptions = [{ label: "HTTPS", value: "https" }];

interface ProxyListCardProps {
  AutoCompleteDisplay?: boolean;
  type: "isp" | "datacenter" | "residential";
  initialProxies?: string[];
  className?: string;
}

const ProxyListCard: React.FC<ProxyListCardProps> = ({
  AutoCompleteDisplay = true,
  type,
  initialProxies = [],
  className,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedProtocol, setSelectedProtocol] = useState<string>("");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const [downloadedAll, setDownloadedAll] = useState(false);
  const [proxies, setProxies] = useState<string[]>(initialProxies);

  const searchParams = useSearchParams();
  const { theme } = useTheme();

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);

    setTimeout(() => setCopiedIndex(null), 1000);
  };

  const { loading, fetch } = useFetch(getOrderData, false);

  useEffect(() => {
    if (initialProxies && initialProxies.length !== 0) {
      setProxies(initialProxies);
    }
  }, [initialProxies]);

  useEffect(() => {
    const id = searchParams.get("id");
    const order_id = searchParams.get("order_id");

    if (id && order_id) {
      fetch(type, id, order_id)
        .then((resp) => {
          const totalProxies = new Array<string>();
          if (resp.data?.length > 0) {
            resp.data.map((proxyDetails: any) => {
              if (proxyDetails?.credentials) {
                totalProxies.push(proxyDetails.credentials);
              } else if (proxyDetails.proxies?.length > 0) {
                proxyDetails.proxies.map((proxy: any) => {
                  totalProxies.push(
                    `${proxy.ip_address}:${proxy.port}:${proxy.username}:${proxy.password}`
                  );
                });
              }
              setProxies(totalProxies);
            });
          }
        })
        .catch((err) => {
          if (err.text) {
            return toast.error(err.text);
          }
        });
    }
  }, [searchParams]);

  const downloadAll = () => {
    if (proxies && proxies.length > 0) {
      const blob = new Blob([proxies.join("\n")], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download =
        type === "residential"
          ? "beyondproxy-residential-export.txt"
          : type === "isp"
          ? "beyondproxy-isp-export.txt"
          : "beyondproxy-datacenter-export.txt";
      a.click();
      URL.revokeObjectURL(url);
      setDownloadedAll(true);
      setTimeout(() => setDownloadedAll(false), 1000);
    }
  };

  const copyAllToClipboard = () => {
    if (proxies && proxies.length > 0) {
      navigator.clipboard.writeText(proxies.join("\n"));
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 1000);
    }
  };

  return (
    <Card
      className={cn(
        "p-0.5 w-full flex flex-col relative pb-1 max-h-[560px]",
        className
      )}
    >
      <div
        className={cn(
          "p-3 border-b border-borderGrey bg-white flex items-center justify-between overflow-hidden",
          "dark:bg-dark-200 dark:border-dark-200"
        )}
      >
        <div className="flex items-center gap-5">
          <TextXs>Proxy List</TextXs>
          <TextXs className="py-1 px-2 border border-borderGrey4 dark:bg-dark-300 dark:border-dark-300 rounded text-lightBlue">
            {proxies?.length ?? 0}
          </TextXs>
        </div>
        <div className="flex gap-2 text-[#B1B1B1]">
          <p
            onClick={downloadAll}
            className="rounded-lg bg-grey2 hover:bg-gray-200 dark:bg-dark-300 dark:hover:bg-dark-300/70 px-2.5 py-2 cursor-pointer"
          >
            {downloadedAll ? (
              <TickIcon className="w-4 h-[19px]" />
            ) : (
              <DownloadIcon />
            )}
          </p>
          <p
            onClick={copyAllToClipboard}
            className="rounded-lg bg-grey2 hover:bg-gray-200 dark:bg-dark-300 dark:hover:bg-dark-300/70 px-2.5 py-2 cursor-pointer"
          >
            {copiedAll ? <TickIcon className="w-4 h-[19px]" /> : <CopyIcon />}
          </p>
        </div>
      </div>

      {/* Scrollable Proxy List with Sticky Fade Effect */}
      <div className="p-3 flex flex-col gap-2.5 pb-20 overflow-auto flex-1 relative">
        {loading && <Loader />}
        {proxies?.map((item, index) => (
          <div
            key={index}
            className="flex items-center cursor-pointer relative"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <TextSm className="text-grey8 hover:text-foreground whitespace-nowrap">
              {item}
            </TextSm>

            {hoveredIndex === index && (
              <Button
                onClick={() => copyToClipboard(item, index)}
                className="text-lightBlue absolute right-0"
                variant="outlined"
              >
                {copiedIndex === index ? "Copied!" : "Copy"}
              </Button>
            )}
          </div>
        ))}
      </div>
      <div className="absolute bottom-0 left-0 right-0 w-full">
        <Image
          src={theme === "dark" ? DarkFadeEffect : FadeEffect}
          alt=""
          className="w-full"
        />
      </div>

      {AutoCompleteDisplay && (
        <div className="p-3 flex items-end justify-end w-full gap-3 z-10">
          <Autocomplete
            className="w-1/5"
            startAdornment="HTTPS"
            options={protocolOptions}
            value={selectedProtocol}
            onChange={(value) => setSelectedProtocol(value?.value || "")}
          />
          <Autocomplete
            startAdornment="Format"
            className="w-1/5"
            options={protocolOptions}
            value={selectedProtocol}
            onChange={(value) => setSelectedProtocol(value?.value || "")}
          />
        </div>
      )}
    </Card>
  );
};

export default ProxyListCard;
