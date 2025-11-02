import React, { useState, useEffect } from "react";
import "./index.css";

const FilterSidebar = ({ setFilters }) => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [isCustomizable, setIsCustomizable] = useState(false);

  const [fabric, setFabric] = useState("all");
  const [segment, setSegment] = useState("all");
  const [suitableFor, setSuitableFor] = useState("all");
  const [material, setMaterial] = useState("all");
  const [pattern, setPattern] = useState("all");

  const fabricOptions = ["Cotton", "Silk", "Wool", "Linen"];
  const segmentOptions = ["Men", "Women", "Kids"];
  const suitableOptions = ["Casual", "Formal", "Sports"];
  const materialOptions = ["Polyester", "Leather", "Denim"];
  const patternOptions = ["Plain", "Striped", "Checked", "Printed"];

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch("https://fakestoreapi.com/products/categories");
      const data = await res.json();
      setCategories(data);
    };
    fetchCategories();
  }, []);

  // When any filter changes, send all to parent
  useEffect(() => {
    setFilters({
      category: selectedCategory,
      priceRange,
      customizable: isCustomizable,
      fabric,
      segment,
      suitableFor,
      material,
      pattern,
    });
  }, [
    selectedCategory,
    priceRange,
    isCustomizable,
    fabric,
    segment,
    suitableFor,
    material,
    pattern,
    setFilters,
  ]);

  return (
    <aside className="filter-sidebar">
     
      <div className="filter-section">
        <label className="checkbox">
          <input
            type="checkbox"
            checked={isCustomizable}
            onChange={() => setIsCustomizable(!isCustomizable)}
          />
          CUSTOMIZABLE
        </label>
      </div>

      <div className="filter-section">
        <h4>IDEAL FOR</h4>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">All</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <h4>PRICE RANGE</h4>
        <div className="price-range">
          <input
            type="range"
            min="0"
            max="1000"
            step="10"
            value={priceRange[1]}
            onChange={(e) =>
              setPriceRange([0, Number(e.target.value)])
            }
          />
          <p>Up to ${priceRange[1]}</p>
        </div>
      </div>

      <div className="filter-section">
        <h4>FABRIC</h4>
        <select value={fabric} onChange={(e) => setFabric(e.target.value)}>
          <option value="all">All</option>
          {fabricOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <h4>SEGMENT</h4>
        <select value={segment} onChange={(e) => setSegment(e.target.value)}>
          <option value="all">All</option>
          {segmentOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <h4>SUITABLE FOR</h4>
        <select
          value={suitableFor}
          onChange={(e) => setSuitableFor(e.target.value)}
        >
          <option value="all">All</option>
          {suitableOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <h4>RAW MATERIALS</h4>
        <select
          value={material}
          onChange={(e) => setMaterial(e.target.value)}
        >
          <option value="all">All</option>
          {materialOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <h4>PATTERN</h4>
        <select value={pattern} onChange={(e) => setPattern(e.target.value)}>
          <option value="all">All</option>
          {patternOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
    </aside>
  );
};

export default FilterSidebar;
