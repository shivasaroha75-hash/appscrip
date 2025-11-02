import React, { useState } from "react";
import { Search, Heart, User, ShoppingBag } from "lucide-react";
import "./index.css";

const Header = ({
  onWishlistClick,
  wishlistCount,
  isWishlistActive,
  onCartClick,
  cartCount,
  searchTerm,
  setSearchTerm,
  onNavClick,
}) => {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <header className="header-container">
      {/* 🔹 Top Bar */}
      <div className="top-bar">
        <p>Welcome to our store!</p>
      </div>

      {/* 🔹 Navbar */}
      <nav className="navbar">
        <div className="logo">My Store</div>

        <ul className="nav-links">
          <li onClick={() => onNavClick("shop")}>SHOP</li>
          <li onClick={() => onNavClick("skills")}>SKILLS</li>
          <li onClick={() => onNavClick("stories")}>STORIES</li>
          <li onClick={() => onNavClick("about")}>ABOUT</li>
          <li onClick={() => onNavClick("contact")}>CONTACT US</li>
        </ul>

        {/* 🔹 Icons */}
        <div className="nav-icons">
          {/* 🔍 Search */}
          <div className="search-container">
            {showSearch && (
              <input
                type="text"
                placeholder="Search products..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            )}
            <Search
              className="icon"
              onClick={() => setShowSearch((prev) => !prev)}
            />
          </div>

          {/* ❤️ Wishlist */}
          <div
            className={`wishlist ${isWishlistActive ? "active" : ""}`}
            onClick={onWishlistClick}
          >
            <Heart
              className="icon"
              fill={isWishlistActive ? "red" : "none"}
              color={isWishlistActive ? "red" : "black"}
            />
            {wishlistCount > 0 && (
              <span className="badge">{wishlistCount}</span>
            )}
          </div>

          {/* 👤 User */}
          <User className="icon" />

          {/* 🛒 Cart */}
          <div className="cart" onClick={onCartClick}>
            <ShoppingBag className="icon" />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
