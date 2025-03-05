"use client";

import { useState } from "react";
import ProxyListCard from "../Proxies/ProxyListCard";
import ProxyGeneratorCard from "./ProxyGeneratorCard";

const ProxyControlPanel = () => {
  const [proxies, setProxies] = useState<string[]>([]);
  return (
    <div className="flex gap-4">
      <ProxyGeneratorCard setProxies={setProxies} />
      <ProxyListCard proxies={proxies} AutoCompleteDisplay={false} />
    </div>
  );
};
export default ProxyControlPanel;
