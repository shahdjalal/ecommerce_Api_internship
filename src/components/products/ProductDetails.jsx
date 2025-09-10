import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import UseFetchProduct from "../hooks/UseFetchProduct";
import Loader from "../loading/Loader";
import { CiEdit } from "react-icons/ci";
import { MdDeleteForever } from "react-icons/md";
import style from "./Products.module.css";
import { toast } from "react-toastify";
import axios from "axios";

export default function ProductDetails() {
  const { id } = useParams();

  //product details
  const { data, error, isLoading } = UseFetchProduct(
    `${import.meta.env.VITE_API_URL}/products/${id}`
  );

  const navigate = useNavigate();

  console.log(data);

  // delete
  const deleteProduct = async () => {
    if (!id) return;

    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/products/${id}`);
      toast.success("Product deleted!", {
        position: "top-right",
        autoClose: 2000,
      });

      navigate("/products");
    } catch (err) {
      console.error(err);
      toast.error("Delete failed. Please try again.", {
        position: "top-right",
      });
    }
  };

  const goEdit = () => navigate(`/products/${id}/edit`);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      {error ? <div className="alert alert-danger">{error}</div> : " "}

      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <div className="card m-3">
              <img
                src={`https://placehold.co/600x400?text=${encodeURIComponent(
                  data.name
                )}`}
                alt={data.name}
                className="img-fluid mb-4"
              />
              <div className="card-body">
                <h3 className="card-title">{data.name}</h3>
                <p className="text-danger">{data.price}$</p>

                <button
                  type="button"
                  onClick={goEdit}
                  className={`btn  ms-3 ${style.edit}`}
                >
                  <CiEdit size={22} />
                </button>

                <button
                  type="button"
                  onClick={deleteProduct}
                  className={`btn ms-3 ${style.delete}`}
                >
                  <MdDeleteForever size={22} />
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-8 mt-3">
            <div className="product-details">
              <p className="card-text">{data.description}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
