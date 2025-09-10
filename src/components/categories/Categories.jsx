import React, { useEffect, useState } from "react";
import UseFetch from "../hooks/UseFetch";
import Loader from "../loading/Loader";
import style from "./Categories.module.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import { MdDeleteForever } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import axios from "axios";
import { toast } from "react-toastify";
export default function Categories() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  //get categories
  const { data, error, isLoading } = UseFetch(
    `${import.meta.env.VITE_API_URL}/Categories`
  );
  useEffect(() => {
    setItems(Array.isArray(data) ? data : []);
  }, [data]);

  console.log("VITE_API_URL =", import.meta.env.VITE_API_URL);

  console.log(data);

  //delete
  const deleteProduct = async (id) => {
    if (!id) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/Categories/${id}`);
      setItems((prev) => prev.filter((x) => x.id !== id));
      toast.success("Category deleted!", {
        position: "top-right",
        autoClose: 2000,
      });
    } catch (err) {
      console.error(err);
      toast.error("Delete failed. Please try again.", {
        position: "top-right",
      });
    }
  };

  const goEdit = (id) => navigate(`/Categories/${id}/edit`);

  if (isLoading) {
    return <Loader />;
  }

  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="container p-4">
      <h1 className="text-center mt-3 mb-4">Categories</h1>

      <div className="row">
        {items.map((c) => (
          <div key={c.id} className="col-12 col-sm-6 col-lg-4">
            <div className={style.category}>
              <h3 className="text-center">{c.name}</h3>
              <div className="text-center mb-3">
                <Link to={`/category/${c.id}`}>Details</Link>
              </div>
              <button
                type="button"
                onClick={() => goEdit(c.id)}
                className={`btn r ms-3 ${style.edit}`}
              >
                <CiEdit size={22} />
              </button>

              <button
                type="button"
                onClick={() => deleteProduct(c.id)}
                className={`btn  ms-3 ${style.delete}`}
              >
                <MdDeleteForever size={22} />
              </button>
            </div>
          </div>
        ))}

        {!items.length && (
          <div className="text-center text-muted">No categories found.</div>
        )}
      </div>
    </div>
  );
}
