"use client";

import Autocomplete from "@/components/Autocomplete";
import Button from "@/components/Button";
import Card from "@/components/Card";
import InputText from "@/components/InputText";
import TextXs from "@/components/Typography/TextXs";
import { useState } from "react";

const portOptions = [
  { label: "HTTPS", value: "https" },
  { label: "SOCKS5", value: "socks5" },
];

const rotationOptions = [{ label: "Random", value: "random" }];
const formatOptions = [
  { label: "ip:port:username:password", value: "ip:port:username:password" },
];
const ProxyGeneratorCard = () => {
  const [selectedPort, setSelectedPort] = useState<string>(
    portOptions[0].value
  );
  const [selectedRotation, setSelectedRotation] = useState<string>(
    rotationOptions[0].value
  );

  const [selectedFormat, setSelectedFormat] = useState<string>(
    formatOptions[0].value
  );
  const [quantity, setQuantity] = useState<number>(1);

  return (
    <Card className="p-3 w-fit">
      <TextXs className="border-b-2 border-dashed border-grey7 pb-4">
        Proxy Generator
      </TextXs>

      <div className="flex mt-4 gap-4">
        <Autocomplete
          nextToStartAdronment={true}
          nextToStartAdronmentLeft={70}
          startAdornment="Socket"
          options={portOptions}
          value={selectedPort}
          onChange={({ value }) => setSelectedPort(value)}
          label="Port"
          className="w-52"
        />
        <Autocomplete
          nextToStartAdronment={true}
          nextToStartAdronmentLeft={70}
          startAdornment="Cycling"
          label="Rotation"
          value={selectedRotation}
          options={rotationOptions}
          onChange={({ value }) => setSelectedRotation(value)}
          className="w-52"
        />
      </div>

      <div className="flex mt-4 gap-4">
        <InputText
          nextToStartAdronment={true}
          label="Quantity"
          startAdornmentSecondary="Amount"
          className="w-36"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          paddingY="py-5"
        />
        <Autocomplete
          nextToStartAdronment={true}
          startAdornment="Structure"
          label="Format"
          value={selectedFormat}
          options={formatOptions}
          onChange={({ value }) => setSelectedFormat(value)}
          className="w-72"
        />
      </div>

      <div className="flex mt-4 gap-4">
        <Autocomplete
          nextToStartAdronment={true}
          nextToStartAdronmentLeft={115}
          startAdornment="Select Country"
          left="pl-32"
          options={portOptions}
          value={selectedPort}
          onChange={({ value }) => setSelectedPort(value)}
          label="Country"
          className="w-52"
        />
        <Autocomplete
          nextToStartAdronment={true}
          nextToStartAdronmentLeft={95}
          startAdornment="Select State"
          left="pl-28"
          label="State"
          value={selectedRotation}
          options={rotationOptions}
          onChange={({ value }) => setSelectedRotation(value)}
          className="w-52"
        />
      </div>

      <div className="mt-4">
        <Autocomplete
          nextToStartAdronment={true}
          startAdornment="Select City"
          label="City"
          value={selectedRotation}
          options={rotationOptions}
          onChange={({ value }) => setSelectedRotation(value)}
          className="w-full"
        />
      </div>

      <Button variant="primaryBig" className="mt-4 w-full">
        Generate Proxy
      </Button>
    </Card>
  );
};
export default ProxyGeneratorCard;
