import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import './css/ShopCategory.css';
import { ShopContext } from "../Context/ShopContext";
import dropdown_icon from '../Components/Assets/dropdown_icon.png';
import Item from "../Components/Item/Item";

const ShopCategory = (props) => {
  const { allProducts } = useContext(ShopContext);
  const [visibleCount, setVisibleCount] = useState(8);

  if (!allProducts || !Array.isArray(allProducts)) {
    return <p>Loading products...</p>;
  }

  const filteredProducts = allProducts.filter(
    item => item.category === props.category
  );

  if (filteredProducts.length === 0) {
    return <p>No products found in this category.</p>;
  }

  const productsToShow = filteredProducts.slice(0, visibleCount);

  const loadMore = () => {
    setVisibleCount(prev => prev + 4);
  };

  return (
    <div className="shopcategory">
      <img
        className="shopcategory-banner"
        src={props.banner}
        alt="category banner"
      />

      <div className="shopcategory-indexsort">
        <p>
          <span>Showing 1–{productsToShow.length}</span> out of {filteredProducts.length} products
        </p>
        <div className="shopcategory-sort">
          Sort by <img src={dropdown_icon} alt="Sort Icon" />
        </div>
      </div>

      <div className="shopcategory-products">
        {productsToShow.map((item) => (
          <Link key={item.id} to={`/product/${item.id}`}>
            <Item
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          </Link>
        ))}
      </div>

      {productsToShow.length < filteredProducts.length && (
        <div className="shopcategory-loadmore" onClick={loadMore}>
          Explore More
        </div>
      )}
    </div>
  );
};

export default ShopCategory;
