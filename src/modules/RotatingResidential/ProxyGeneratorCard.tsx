/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Autocomplete from "@/components/Autocomplete";
import Button from "@/components/Button";
import Card from "@/components/Card";
import InputText from "@/components/InputText";
import TextXs from "@/components/Typography/TextXs";
import { QUERY_KEYS } from "@/constants/keys";
import { getResidentialCountries, residentialGenerator } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const portOptions = [
  { label: "HTTPS", value: "https" },
  { label: "SOCKS5", value: "socks5" },
];
const rotationOptions = [
  { label: "Rotating", value: "rotating" },
  { label: "Sticky", value: "sticky" },
];
const formatOptions = [
  { label: "ip:port:username:password", value: "1" },
  {
    label: "hostname:port@username:password",
    value: "2",
  },
  {
    label: "username:password:hostname:port",
    value: "3",
  },
  {
    label: "username:password@hostname:port",
    value: "4",
  },
];

interface ProxyGeneratorCardProps {
  setProxies: (proxies: string[]) => void;
}

const ProxyGeneratorCard: React.FC<ProxyGeneratorCardProps> = ({
  setProxies,
}) => {
  const [selectedCountry, setSelectedCountry] = useState<string>("any");
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [isLoactionEnabled, setIsLocationEnabled] = useState<boolean>(false);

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
  const [submitData, setSubmitData] = useState<any>({
    country: "any",
    type: "rotating",
    port: "https",
    format: 1,
    qty: 1,
    ttl_time: 0,
  });

  // fetch countries
  const { data: countries } = useQuery({
    queryKey: QUERY_KEYS.RESIDENTIAL_COUNTRIES,
    queryFn: () => getResidentialCountries(),
  });

  const countryOptions =
    countries?.map((country) => ({
      label: country.name,
      value: country.code,
    })) || [];

  // Handle country change and reset dependent states
  const handleCountryChange = (selectedCountryName: string) => {
    setSelectedCountry(selectedCountryName);
    setSelectedState("");
    setSelectedCity("");
  };

  // Filter states by selected country
  const selectedCountryData = countries?.find(
    (country) => country.code === selectedCountry
  );
  const stateOptions =
    selectedCountryData?.states.map((state) => ({
      label: state.name,
      value: state.name,
    })) || [];

  // Handle state change and reset city selection
  const handleStateChange = (stateName: string) => {
    setSelectedState(stateName);
    setSelectedCity("");
  };

  // Filter cities by selected state
  const selectedStateData = selectedCountryData?.states.find(
    (state) => state.name === selectedState
  );
  const cityOptions =
    selectedStateData?.cities.map((city) => ({
      label: city.name,
      value: city.name,
    })) || [];

  // Handle city change
  const handleCityChange = (cityName: string) => {
    setSelectedCity(cityName);
  };

  const resetFields = () => {
    setSelectedCountry("ae");
    setSelectedState("");
    setSelectedCity("");
    setSelectedPort(portOptions[0].value);
    setSelectedRotation(rotationOptions[0].value);
    setSelectedFormat(formatOptions[0].value);
    setQuantity(1);
  };

  // useQuery for fetching generated proxies
  const {
    data: generatorData,
    refetch,
    isFetching,
    isSuccess,
    isError,
  } = useQuery({
    queryKey: [QUERY_KEYS.RESIDENTIAL_GENERATOR, submitData],
    queryFn: () => {
      return residentialGenerator(
        selectedCountry,
        selectedRotation,
        selectedPort,
        Number(selectedFormat),
        quantity,
        submitData.ttl_time
      );
    },

    enabled: false,
  });

  console.log(generatorData);

  useEffect(() => {
    if (isSuccess) {
      toast.success("generated successfully");
      setProxies(generatorData);

      resetFields();
    } else if (isError) {
      toast.error("generation failed");
    }
  }, [isSuccess, isError, generatorData, setProxies]);

  const handleGenerateProxies = () => {
    const data = {
      country: selectedCountry || "any",
      state: selectedState || undefined,
      city: selectedCity || undefined,
      port: selectedPort,
      rotation: selectedRotation,
      format: Number(selectedFormat),
      qty: quantity,
      type: "rotating",
    };

    setSubmitData(data);
    refetch();
  };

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
          className="max-w-[269px]"
        />
      </div>

      <div className="mt-4 flex items-center">
        <input
          checked={isLoactionEnabled}
          onChange={(e) => setIsLocationEnabled(e.target.checked)}
          type="checkbox"
          id="checkbox"
          className="mr-1"
        />
        <label
          htmlFor="checkbox"
          className="cursor-pointer text-sm font-medium"
        >
          I want to select a specific location.
        </label>
      </div>

      <div className="flex mt-4 gap-4">
        <Autocomplete
          searchable
          fullWidth
          nextToStartAdronment={true}
          nextToStartAdronmentLeft={115}
          startAdornment="Select Country"
          left="pl-32"
          options={isLoactionEnabled ? countryOptions : []}
          value={selectedCountry}
          onChange={({ value }) => handleCountryChange(value)}
          label="Country"
          disabled={!isLoactionEnabled}
        />
      </div>

      <div className="flex gap-4 mt-4">
        <Autocomplete
          searchable
          nextToStartAdronment={true}
          nextToStartAdronmentLeft={95}
          startAdornment="Select State"
          left="pl-28"
          label="State"
          value={selectedState}
          options={isLoactionEnabled ? stateOptions : []}
          onChange={({ value }) => handleStateChange(value)}
          className="w-full"
          disabled={!isLoactionEnabled}
        />
        <Autocomplete
          searchable
          nextToStartAdronment={true}
          startAdornment="Select City"
          label="City"
          value={selectedCity}
          options={isLoactionEnabled ? cityOptions : []}
          onChange={({ value }) => handleCityChange(value)}
          className="w-full"
          disabled={!isLoactionEnabled}
        />
      </div>

      <Button
        variant="primaryBig"
        className="mt-4 w-full"
        onClick={handleGenerateProxies}
        disabled={isFetching}
      >
        {isFetching ? "Generating..." : "Generate Proxy"}
      </Button>
    </Card>
  );
};
export default ProxyGeneratorCard;
