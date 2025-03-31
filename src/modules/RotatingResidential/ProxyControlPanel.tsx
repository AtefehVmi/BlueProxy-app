"use client";

import { useState } from "react";
import ProxyListCard from "../Proxies/ProxyListCard";
import ProxyGeneratorCard from "./ProxyGeneratorCard";

const ProxyControlPanel = () => {
  const [proxies, setProxies] = useState<string[]>([]);

  return (
    <>
      <ProxyGeneratorCard setProxies={setProxies} />
      <ProxyListCard
        type="residential"
        initialProxies={proxies}
        AutoCompleteDisplay={false}
      />
    </>
  );
};
export default ProxyControlPanel;
