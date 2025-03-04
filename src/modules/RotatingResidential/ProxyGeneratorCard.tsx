"use client";

import Autocomplete from "@/components/Autocomplete";
import Button from "@/components/Button";
import Card from "@/components/Card";
import InputText from "@/components/InputText";
import TextXs from "@/components/Typography/TextXs";
import { QUERY_KEYS } from "@/constants/keys";
import { getResidentialCountries } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const portOptions = [
  { label: "HTTPS", value: "https" },
  { label: "SOCKS5", value: "socks5" },
];
const rotationOptions = [{ label: "Random", value: "random" }];
const formatOptions = [
  { label: "ip:port:username:password", value: "ip:port:username:password" },
  {
    label: "hostname:port@username:password",
    value: "hostname:port@username:password",
  },
  {
    label: "username:password:hostname:port",
    value: "username:password:hostname:port",
  },
  {
    label: "username:password@hostname:port",
    value: "username:password@hostname:port",
  },
];

const ProxyGeneratorCard = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>("Germany");
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");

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

  const { data: countries } = useQuery({
    queryKey: QUERY_KEYS.RESIDENTIAL_COUNTRIES,
    queryFn: () => getResidentialCountries(),
  });

  // Update the state options when a country is selected
  const countryOptions =
    countries?.map((country) => ({
      label: country.name,
      value: country.name,
    })) || [];

  // Handle country change and reset dependent states
  const handleCountryChange = (selectedCountryName: string) => {
    setSelectedCountry(selectedCountryName);
    setSelectedState("");
    setSelectedCity("");
  };

  // Filter states by selected country
  const selectedCountryData = countries?.find(
    (country) => country.name === selectedCountry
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
          options={countryOptions}
          value={selectedCountry}
          onChange={({ value }) => handleCountryChange(value)}
          label="Country"
          className="w-52"
        />
        <Autocomplete
          nextToStartAdronment={true}
          nextToStartAdronmentLeft={95}
          startAdornment="Select State"
          left="pl-28"
          label="State"
          value={selectedState}
          options={stateOptions}
          onChange={({ value }) => handleStateChange(value)}
          className="w-52"
        />
      </div>

      <div className="mt-4">
        <Autocomplete
          nextToStartAdronment={true}
          startAdornment="Select City"
          label="City"
          value={selectedCity}
          options={cityOptions}
          onChange={({ value }) => handleCityChange(value)}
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
