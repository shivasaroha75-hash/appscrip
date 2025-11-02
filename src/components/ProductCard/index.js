

import { Heart, ShoppingCart } from "lucide-react";
import "./index.css";

const ProductCard = ({ product, onToggleLike, isLiked, onAddToCart }) => {
  return (
    <div className="product-card">
      {/* ❤️ Like Button */}
      <button className={`like-btn ${isLiked ? "liked" : ""}`} onClick={() => onToggleLike(product)}>
        <Heart size={22} fill={isLiked ? "red" : "none"} color={isLiked ? "red" : "black"} />
      </button>

      {/* 🖼️ Image */}
      <img src={product.image} alt={product.title} className="product-image" />

      {/* 🛒 Info */}
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">${product.price}</p>
        <button className="add-cart-btn" onClick={() => onAddToCart(product)}>
          <ShoppingCart size={16} /> Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
