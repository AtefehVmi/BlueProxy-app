"use client";
import React, { useState } from "react";
import CopyIcon from "public/icons/copy.svg";
import TickIcon from "public/icons/tick-icon.svg";

const CopyButton = ({
  value,
  className,
}: {
  value: string;
  className?: string;
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 5000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <button onClick={handleCopy} className={className}>
      {copied ? (
        <TickIcon className="w-4 h-4" />
      ) : (
        <CopyIcon className="w-4 h-4" />
      )}
    </button>
  );
};

export default CopyButton;
