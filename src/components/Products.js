import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add } from "../store/cartSlice";
import { getProducts } from "../store/productSlice";
import StatusCode from "../utils/StatusCode";

const Products = () => {
  const dispatch = useDispatch();
  const { data: products, status } = useSelector((state) => state.product);

  useEffect(() => {
    ///api
    dispatch(getProducts());

    // const fetchProducts = async () => {
    //   const response = await fetch("https://fakestoreapi.com/products");
    //   const data = await response.json();
    //   setProducts(data);
    // };
  }, []);

  const handleAdd = (product) => {
    dispatch(add(product));
  };
  

  if (status === StatusCode.LOADING) {
    return <p className="loader"></p>;
  }
  if (status === StatusCode.ERROR) {
    return (
      <p>Something went to Wrong !😫 So please try again after sometime</p>
    );
  }
  return (
    <div className="productsWrapper">
      {products.map((product) => {
        const { id, image, title, price } = product;
        return (
          <div className="card" key={id}>
            <img src={image} alt="img" />
            <h4>{title}</h4>
            <h5>{price}</h5>
            <button className="btn" onClick={() => handleAdd(product)}>
              Add to cart
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Products;
