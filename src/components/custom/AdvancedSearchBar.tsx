"use client";

import { useState } from "react";
import { Search, Mic, Camera, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceholdersAndVanishInput } from "../ui/placeholders-and-vanish-input";
import { HoverBorderGradient } from "../ui/hover-border-gradient";

export function AdvancedSearchBar() {
  const placeholders = [
    "What's the first rule of Fight Club?",
    "Who is Tyler Durden?",
    "Where is Andrew Laeddis Hiding?",
    "Write a Javascript method to reverse a string",
    "How to assemble your own PC?",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
  };
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("submitted");
  };
  const [query, setQuery] = useState("");
  const [isListening, setIsListening] = useState(false);

  return (
    <div className="relative w-full group">
      <div className="flex gap-3 items-center">
        <div className="relative w-full">
          <PlaceholdersAndVanishInput
            placeholders={placeholders}
            onChange={handleChange}
            onSubmit={onSubmit}
          />
        </div>
        <HoverBorderGradient>Submit</HoverBorderGradient>
      </div>

      <div className="flex flex-wrap gap-2 justify-center mt-4">
        {[
          "Latest AI trends",
          "Weather today",
          "Stock market news",
          "Recipe ideas",
        ].map((suggestion) => (
          <button
            key={suggestion}
            onClick={() => setQuery(suggestion)}
            className="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
