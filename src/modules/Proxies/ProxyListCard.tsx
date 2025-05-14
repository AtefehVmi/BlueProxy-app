"use client";

import Button from "@/components/Button";
import Card from "@/components/Card";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import React, { useEffect, useState } from "react";
import Autocomplete from "@/components/Autocomplete";

import DownloadIcon from "public/icons/download.svg";
import TickIcon from "public/icons/tick-icon.svg";

import useFetch from "@/hooks/useFetch";
import { extendOrder, getOrderData } from "@/services/Api";
import { useSearchParams } from "next/navigation";
import Loader from "@/components/Loader";
import { toast } from "react-toastify";
import cn from "@/utils/cn";
import CopyButton from "@/components/CopyButton";
import { formatOptions, portOptions } from "@/constants/options";
import { InvoicesProps } from "@/services/models";
import StatusColumn from "@/components/Cells/StatusColumn";
import Pill from "@/components/Cells/Pill";
import { getDateDistance } from "@/utils/DateDistance";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";

interface ProxyListCardProps {
  AutoCompleteDisplay?: boolean;
  type: "isp" | "datacenter" | "residential";
  initialProxies?: string[];
  className?: string;
}

const ProxyListCard: React.FC<ProxyListCardProps> = ({
  type,
  initialProxies = [],
  className,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const [selectedPort, setSelectedPort] = useState<string>(
    portOptions[0].value
  );
  const [selectedFormat, setSelectedFormat] = useState<string>(
    formatOptions[0].value
  );

  const [downloadedAll, setDownloadedAll] = useState(false);
  const [proxies, setProxies] = useState<string[]>(initialProxies);
  const [orderData, setOrderData] = useState<InvoicesProps>();

  const queryClient = useQueryClient();

  const handleFormatChange = (value: string) => {
    setSelectedFormat(value);
    formatProxies([orderData], value);
  };

  const searchParams = useSearchParams();

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);

    setTimeout(() => setCopiedIndex(null), 1000);
  };

  const { loading, fetch } = useFetch(getOrderData, false);

  const { loading: extendLoading, fetch: extendFetch } = useFetch(
    extendOrder,
    false,
    { toastOnError: true }
  );

  const handleExtend = () => {
    if (orderData) {
      extendFetch(type, orderData.id).then(() => {
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.INVOICES,
        });
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.USER,
        });
        toast.success("Order Extended!");
      });
    }
  };

  useEffect(() => {
    if (initialProxies && initialProxies.length !== 0) {
      setProxies(initialProxies);
    }
  }, [initialProxies]);

  useEffect(() => {
    if (!orderData) {
      return;
    }
    formatProxies([orderData], selectedFormat, true);
  }, [selectedPort]);

  const formatProxy = (proxy: any, format?: string, formatPort?: boolean) => {
    const { ip_address, port: orderPort, username, password } = proxy;
    const finalFormat = format || selectedFormat;

    let port = orderPort;
    if (formatPort && selectedPort === "socks5") {
      port = 12324;
    }

    switch (finalFormat) {
      case "1":
        return `${ip_address}:${port}:${username}:${password}`;
      case "2":
        return `${ip_address}:${port}@${username}:${password}`;
      case "3":
        return `${username}:${password}:${ip_address}:${port}`;
      case "4":
        return `${username}:${password}@${ip_address}:${port}`;
      default:
        return `${ip_address}:${port}:${username}:${password}`;
    }
  };

  const formatProxies = (data: any, format: string, formatPort?: boolean) => {
    if (!data?.length) return "";

    const totalProxies = new Array<string>();

    data.forEach((proxyDetails: any) => {
      if (proxyDetails?.credentials) {
        totalProxies.push(proxyDetails.credentials);
      } else if (proxyDetails.proxies?.length > 0) {
        proxyDetails.proxies.forEach((proxy: any) => {
          totalProxies.push(formatProxy(proxy, format, formatPort));
        });
      }
    });

    setProxies(totalProxies);
  };

  useEffect(() => {
    const id = searchParams.get("id");
    const order_id = searchParams.get("order_id");

    if (id && order_id) {
      fetch(type, id, order_id)
        .then((resp) => {
          setOrderData({ ...resp.order, proxies: resp.proxies });
          formatProxies(resp.data, selectedFormat);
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

  return (
    <Card
      className={cn(
        "p-0.5 w-full flex flex-col relative pb-1 max-h-[560px] lg:max-h-none flex-1 grow",
        className
      )}
    >
      <div
        className={cn(
          "p-3 border-b flex flex-col gap-3 border-borderGrey bg-white overflow-hidden",
          "dark:bg-dark-200 dark:border-dark-200"
        )}
      >
        <div className="flex items-center justify-between">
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
                <TickIcon className="w-4 h-4" />
              ) : (
                <DownloadIcon />
              )}
            </p>
            <CopyButton
              value={proxies.join("\n")}
              className="bg-grey2 hover:bg-gray-200 dark:bg-dark-300 dark:hover:bg-dark-300/70 px-2.5 py-2 rounded-lg"
            />
          </div>
        </div>
        {orderData ? (
          <div className="flex flex-col gap-3">
            <div className="flex gap-3">
              <StatusColumn
                value={
                  new Date() < new Date(orderData?.expire_at ?? "")
                    ? "active"
                    : "expired"
                }
              />
              {orderData?.location && (
                <Pill
                  value={orderData?.location ?? "N/A"}
                  isLoading={loading}
                />
              )}
              <Pill
                value={`${orderData?.qty} proxy${
                  orderData?.qty === 1 ? "" : "ies"
                }`}
                isLoading={loading}
              />
              <Pill
                value={`${getDateDistance(
                  new Date(),
                  orderData?.expire_at ?? new Date()
                )} Remaining`}
                isLoading={loading}
              />
            </div>
            <Autocomplete
              nextToStartAdronment={true}
              startAdornment="Port"
              options={portOptions}
              value={selectedPort}
              onChange={({ value }) => setSelectedPort(value)}
            />

            <Autocomplete
              nextToStartAdronment={true}
              startAdornment="Structure"
              value={selectedFormat}
              options={formatOptions}
              onChange={({ value }) => handleFormatChange(value)}
            />
            <Button onClick={handleExtend} loading={extendLoading}>
              Extend
            </Button>
          </div>
        ) : (
          <></>
        )}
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
    </Card>
  );
};

export default ProxyListCard;
