"use client";

import { useState } from "react";
import ProxyListCard from "../Proxies/ProxyListCard";
import ProxyGeneratorCard from "./ProxyGeneratorCard";
import ProxyCredentials from "../Proxies/ProxyCredentials";
import Card from "@/components/Card";

const ProxyControlPanel = () => {
  const [proxies, setProxies] = useState<string[]>([]);
  const [format, setFormat] = useState<string>("1");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const handleFormatChange = (value: string) => {
    setFormat(value);
  };

  const handleLoadingChange = (value: boolean) => {
    setIsLoading(value);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-5 gap-4 1700:grid-cols-3">
      <ProxyGeneratorCard
        setProxies={setProxies}
        changeFormat={handleFormatChange}
        setLoading={handleLoadingChange}
      />
      <Card className="col-span-1 xl:col-span-3 1700:col-span-2 flex flex-col gap-4 max-h-full">
        <ProxyCredentials
          proxies={proxies}
          format={format}
          isLoading={isLoading}
        />
        <ProxyListCard
          type="residential"
          initialProxies={proxies}
          AutoCompleteDisplay={false}
          className="flex-1 lg:!max-h-60"
        />
      </Card>
    </div>
  );
};
export default ProxyControlPanel;
