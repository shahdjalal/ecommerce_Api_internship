import React from "react";
import UseFetchProduct from "../hooks/UseFetchProduct";
import Loader from "../loading/Loader";
import style from "./Products.module.css";
import { Link } from "react-router-dom";
export default function Products() {
  const { data, error, isLoading } = UseFetchProduct(
    `${import.meta.env.VITE_API_URL}/Products`
  );

  console.log(data);
  if (isLoading) {
    return <Loader />;
  }

  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="container">
        <h1 className="mt-3 mb-3">Products</h1>
        <div className="row  justify-content-center gap-4 ">
          {data.map((product, index) => (
            <div
              key={index}
              className={`col-lg-3 ${style.product} d-flex flex-column`}
            >
              <img
                src={`https://placehold.co/600x400?text=${encodeURIComponent(
                  product.name
                )}`}
                alt={product.name}
                className="img-fluid mb-4"
              />
              <h3>{product.name}</h3>
              <span>{product.price}$</span>
              <Link to={`/products/${product.id}`}> Details </Link>
            </div>
          ))}
          {!data.length && (
            <div className="text-center text-muted">No Products found.</div>
          )}
        </div>
      </div>
    </>
  );
}
