"use client";

import Autocomplete from "@/components/Autocomplete";
import Button from "@/components/Button";
import Card from "@/components/Card";
import InputText from "@/components/InputText";
import TextSm from "@/components/Typography/TextSm";
import { QUERY_KEYS } from "@/constants/keys";
import useFetch from "@/hooks/useFetch";
import { getResidentialCountries, residentialGenerator } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useId, useState } from "react";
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
  { label: "hostname:port:username:password", value: "1" },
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
  changeFormat: (format: string) => void;
  setLoading: (value: boolean) => void;
}

const ProxyGeneratorCard: React.FC<ProxyGeneratorCardProps> = ({
  setProxies,
  changeFormat,
  setLoading,
}) => {
  const [selectedCountry, setSelectedCountry] = useState<string>("any");
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [isLoactionEnabled, setIsLocationEnabled] = useState<boolean>(false);

  const inputId = useId();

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

  const { data: countries } = useQuery({
    queryKey: QUERY_KEYS.RESIDENTIAL_COUNTRIES,
    queryFn: () => getResidentialCountries(),
  });

  const handleFormatChange = (value: string) => {
    setSelectedFormat(value);
    changeFormat(value);
  };

  const countryOptions =
    countries?.map((country) => ({
      label: country.name,
      value: country.code,
    })) || [];

  const handleCountryChange = (selectedCountryName: string) => {
    if (selectedCountryName) {
      setSelectedCountry(selectedCountryName);
      setSelectedState("");
      setSelectedCity("");
    }
  };

  const selectedCountryData = countries?.find(
    (country) => country.code === selectedCountry
  );
  const stateOptions =
    selectedCountryData?.states.map((state) => ({
      label: state.name,
      value: state.name,
    })) || [];

  const handleStateChange = (stateName: string) => {
    setSelectedState(stateName);
    setSelectedCity("");
  };

  const selectedStateData = selectedCountryData?.states.find(
    (state) => state.name === selectedState
  );
  const cityOptions =
    selectedStateData?.cities.map((city) => ({
      label: city.name,
      value: city.name,
    })) || [];

  const handleCityChange = (cityName: string) => {
    setSelectedCity(cityName);
  };

  // const resetFields = () => {
  //   setSelectedCountry("ae");
  //   setSelectedState("");
  //   setSelectedCity("");
  //   setSelectedPort(portOptions[0].value);
  //   setSelectedRotation(rotationOptions[0].value);
  //   setSelectedFormat(formatOptions[0].value);
  //   setQuantity(1);
  // };

  const { loading: isLoading, fetch: refetch } = useFetch(
    residentialGenerator,
    false,
    {
      toastOnError: true,
    }
  );

  useEffect(() => {
    setLoading(isLoading);
  }, [isLoading]);

  const handleGenerateProxies = (e: any, initial?: boolean) => {
    let location = "any";
    if (selectedCountry) {
      location = selectedCountry;
      if (selectedState) {
        location = `${location}_${selectedState.toLowerCase()}`;
        if (selectedCity) {
          location = `${location}_${selectedCity}`;
        }
      }
    }
    const data = {
      country: location,
      state: selectedState || undefined,
      city: selectedCity || undefined,
      port: selectedPort,
      rotation: selectedRotation,
      format: Number(selectedFormat),
      qty: quantity,
      type: selectedRotation,
    };

    refetch(
      location,
      selectedRotation,
      selectedPort,
      Number(selectedFormat),
      quantity,
      submitData.ttl_time
    )
      .then((resp) => {
        if (!initial) {
          toast.success("Generated Successfully");
        }
        setProxies(resp);
      })
      .catch((err) => {
        console.log(err);
      });
    setSubmitData(data);
  };

  useEffect(() => {
    handleGenerateProxies(undefined, true);
  }, []);

  useEffect(() => {
    if (!isLoactionEnabled) {
      setSelectedCountry("any");
      setSelectedState("");
      setSelectedCity("");
    }
  }, [isLoactionEnabled]);

  return (
    <Card className="p-3 md:col-span-2 1700:col-span-1">
      <TextSm responsive className="pb-2">
        Proxy Generator
      </TextSm>

      <div className="grid grid-cols-1 lg:grid-cols-2 mt-4 gap-4">
        <input
          autoComplete="false"
          name="hidden"
          type="text"
          style={{ display: "none" }}
        />
        <Autocomplete
          nextToStartAdronment={true}
          startAdornment="Socket"
          options={portOptions}
          value={selectedPort}
          onChange={({ value }) => setSelectedPort(value)}
          label="Port"
        />
        <Autocomplete
          nextToStartAdronment={true}
          startAdornment="Cycling"
          label="Rotation"
          value={selectedRotation}
          options={rotationOptions}
          onChange={({ value }) => setSelectedRotation(value)}
        />

        <InputText
          nextToStartAdronment={true}
          label="Quantity"
          startAdornment="Amount"
          className="lg:col-span-2"
          value={quantity}
          type="number"
          min={0}
          onChange={(e) => setQuantity(Number(e.target.value))}
          paddingY="py-1.5"
        />
        <Autocomplete
          nextToStartAdronment={true}
          left="pl-[100px]"
          startAdornment="Structure"
          label="Format"
          className="lg:col-span-2"
          value={selectedFormat}
          options={formatOptions}
          onChange={({ value }) => handleFormatChange(value)}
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
          name={`country_${inputId}`}
          autoComplete="off"
          nextToStartAdronment={true}
          startAdornment="Select Country"
          left="pl-[138px]"
          options={isLoactionEnabled ? countryOptions : []}
          value={selectedCountry}
          onChange={({ value }) => handleCountryChange(value)}
          label="Country"
          disabled={!isLoactionEnabled}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <Autocomplete
          searchable
          nextToStartAdronment={true}
          name={`state_${inputId}`}
          autoComplete="off"
          startAdornment="State"
          label="State"
          value={selectedState}
          options={isLoactionEnabled ? stateOptions : []}
          onChange={({ value }) => handleStateChange(value)}
          className="w-full"
          disabled={
            !isLoactionEnabled || selectedCountry === "any" || !selectedCountry
          }
        />
        <Autocomplete
          searchable
          nextToStartAdronment={true}
          name={`city_${inputId}`}
          autoComplete="off"
          startAdornment="City"
          label="City"
          value={selectedCity}
          options={isLoactionEnabled ? cityOptions : []}
          onChange={({ value }) => handleCityChange(value)}
          className="w-full"
          disabled={!isLoactionEnabled || !selectedState}
        />
      </div>

      <Button
        variant="primaryBig"
        className="mt-4 w-full"
        onClick={handleGenerateProxies}
        disabled={isLoading}
      >
        {isLoading ? "Generating..." : "Generate Proxy"}
      </Button>
    </Card>
  );
};
export default ProxyGeneratorCard;
