import { useState, useEffect } from "react";
import Header from "./components/Header";
import FilterSidebar from "./components/FilterSidebar";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import "./App.css";

const App = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [liked, setLiked] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activePage, setActivePage] = useState("shop");
  const [sortOption, setSortOption] = useState("Recommended");
  const [showFilters, setShowFilters] = useState(true);

  const [filters, setFilters] = useState({
    category: "all",
    priceRange: [0, 1000],
    fabric: "all",
    segment: "all",
    suitableFor: "all",
    material: "all",
    pattern: "all",
  });

  // 🧩 Fetch products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      })
      .catch((err) => console.error("API error:", err));
  }, []);

  // 🧠 Apply filters, search & sorting
  useEffect(() => {
    let updated = [...products];

    if (filters.category !== "all") {
      updated = updated.filter((item) => item.category === filters.category);
    }

    updated = updated.filter((item) => item.price <= filters.priceRange[1]);

    if (searchTerm.trim() !== "") {
      updated = updated.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // ✅ Sorting
    switch (sortOption) {
      case "Price: Low to High":
        updated.sort((a, b) => a.price - b.price);
        break;
      case "Price: High to Low":
        updated.sort((a, b) => b.price - a.price);
        break;
      case "A-Z":
        updated.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "Z-A":
        updated.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        break;
    }

    setFilteredProducts(updated);
  }, [filters, products, searchTerm, sortOption]);

  // ❤️ Toggle wishlist
  const handleToggleLike = (product) => {
    setLiked((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      return exists ? prev.filter((p) => p.id !== product.id) : [...prev, product];
    });
  };

  // 🛒 Add to cart
  const handleAddToCart = (product) => {
    setCart((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      return exists ? prev : [...prev, product];
    });
  };

  // 🏬 Navigation handlers
  const handleNavClick = (page) => {
    setActivePage(page);
  };

  // 🩷 Hide filter toggle
  const toggleFilters = () => {
    setShowFilters((prev) => !prev);
  };

  // 🧩 Render content
  const renderContent = () => {
    if (activePage === "shop") {
      return (
        <div className="shop-container">
          <section className="discover-section">
            <h2>DISCOVER OUR PRODUCTS</h2>
            <p>
              Explore a variety of high-quality items curated just for you. Shop
              your favorites and discover new trends!
            </p>
          </section>

          <div className="filter-bar">
            <div className="filter-left">
              <span className="item-count">{filteredProducts.length} ITEMS</span>
              <button className="hide-filter-btn" onClick={toggleFilters}>
                {showFilters ? "HIDE FILTERS" : "SHOW FILTERS"}
              </button>
            </div>

            <div className="filter-right">
              <select
                className="sort-select"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
              >
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>A-Z</option>
                <option>Z-A</option>
              </select>
            </div>
          </div>

          {/* 🧩 Filters + Products */}
          <div className={`main-section ${!showFilters ? "hide-filters" : ""}`}>
            {showFilters && <FilterSidebar setFilters={setFilters} />}
            <ProductList
              products={filteredProducts}
              onToggleLike={handleToggleLike}
              liked={liked}
              onAddToCart={handleAddToCart}
            />
          </div>
        </div>
      );
    } else if (activePage === "stories") {
      return <h2 className="page-content">📖 Stories Section Coming Soon...</h2>;
    } else if (activePage === "skills") {
      return <h2 className="page-content">🧠 Skills Section Coming Soon...</h2>;
    } else if (activePage === "about") {
      return <h2 className="page-content">ℹ️ About Us Section Coming Soon...</h2>;
    } else if (activePage === "contact") {
      return <h2 className="page-content">📞 Contact Us Section Coming Soon...</h2>;
    }
  };

  return (
    <div className="app-container">
      <Header
        onNavClick={handleNavClick}
        cartCount={cart.length}
        wishlistCount={liked.length}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      {renderContent()}
      <Footer />
    </div>
  );
};

export default App;
