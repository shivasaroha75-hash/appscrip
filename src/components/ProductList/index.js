

import ProductCard from "../ProductCard"; 
import "./index.css";

const ProductList = ({ products, onToggleLike, liked, onAddToCart }) =>
  
  // 🔢 Sorting Logic
  {
  

  return (
    <div className="shop-container">
     {/* 🛍 Product Grid */}
      <div className="product-list">
        {products.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            onToggleLike={() => onToggleLike(item)}
            isLiked={liked.some((p) => p.id === item.id)}
            onAddToCart={() => onAddToCart(item)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
