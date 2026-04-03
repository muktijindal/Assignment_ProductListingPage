"use client";

import { useEffect, useState } from "react";
import { fetchCategories } from "../services/api";

export default function CategoryFilter({ setCategory }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories().then(setCategories);
  }, []);

  return (
    <select
      onChange={(e) => setCategory(e.target.value)}
      className="border p-2 mb-4 w-20 rounded-2xl"
    >
      <option value="">All</option>
      {categories.map((cat) => (
        <option key={cat.slug} value={cat.slug}>
          {cat.name || cat.slug}
        </option>
      ))}
    </select>
  );
}
