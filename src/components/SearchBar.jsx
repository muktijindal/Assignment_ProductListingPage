"use client";

import { useMemo } from "react";
import { debounce } from "../utils/debounce";

export default function SearchBar({ onSearch }) {
  const debouncedSearch = useMemo(() => debounce(onSearch, 400), []);

  return (
    <div className="w-full flex justify-center mb-4">
      <input
        type="text"
        placeholder="Search products..."
        className="
          w-full 
          sm:w-2/3 
          md:w-1/2 
          lg:w-1/3 
          border 
          p-2.5 
          rounded-2xl 
          outline-none 
          focus:ring-2 focus:ring-blue-500
        "
        onChange={(e) => debouncedSearch(e.target.value)}
      />
    </div>
  );
}