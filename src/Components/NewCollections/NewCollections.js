import React from "react";
import "./NewCollections.css";
import new_collections from "../Assets/new_collections";
import Item from "../Item/Item";

const NewCollections = () => {
  return (
    <section className="newcollections">
      <h1 className="newcollections-heading">New Collections</h1>
      <hr className="collection-line" />
      
      <div className="collection-items">
        {new_collections.map((item) => (
          <div className="collection-item-wrapper" key={item.id}>
            <Item
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewCollections;
