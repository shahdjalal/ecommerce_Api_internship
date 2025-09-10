import React, { useEffect, useState } from "react";
import style from "./Create.module.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../../components/loading/Loader";

export default function Create() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(isEdit);
  const [serverErr, setServerErr] = useState("");

  const validationSchema = Yup.object({
    name: Yup.string().min(3, "min 3 chars").required("name is required"),
    description: Yup.string().nullable(),
    price: Yup.number()
      .typeError("price must be a number")
      .min(0, "price cannot be negative")
      .required("price is required"),
    categoryId: isEdit
      ? Yup.number()
          .typeError("category Id must be a number")
          .integer("category Id must be integer")
          .min(1, "category Id must be >= 1")
      : Yup.number()
          .typeError("category Id must be a number")
          .integer("category Id must be integer")
          .min(1, "category Id must be >= 1")
          .required("category Id is required"),
  });

  const initialValues = {
    name: "",
    description: "",
    price: "",
    categoryId: "",
  };

  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (vals, { setSubmitting, resetForm }) => {
      try {
        const payload = {
          name: vals.name ?? null,
          description: vals.description ?? null,
          price: vals.price === "" ? null : Number(vals.price),
          categoryId: vals.categoryId === "" ? null : Number(vals.categoryId),
        };

        if (isEdit) {
          await axios.patch(
            `${import.meta.env.VITE_API_URL}/Products/${id}`,
            payload
          );
          toast.success("Product updated!");
        } else {
          await axios.post(`${import.meta.env.VITE_API_URL}/Products`, payload);
          toast.success("Product created!");
          resetForm();
        }

        navigate("/products");
      } catch (err) {
        console.error(err);
        toast.error(isEdit ? "Update failed" : "Create failed");
      } finally {
        setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/Products/${id}`
        );
        formik.setValues({
          name: data?.name ?? "",
          description: data?.description ?? "",
          price: data?.price ?? "",
          categoryId: data?.categoryId ?? "",
        });
      } catch (e) {
        console.error(e);
        setServerErr("Failed to load product.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const {
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    errors,
    touched,
    isSubmitting,
  } = formik;

  if (loading) return <Loader />;
  if (serverErr)
    return <div className="container mt-5 alert alert-danger">{serverErr}</div>;

  return (
    <div className="container mt-5">
      <h2 className="mb-3">{isEdit ? "Edit Product" : "Create New Product"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <input
            type="text"
            className="form-control"
            id="title"
            placeholder="Enter product title"
            name="name"
            value={values.name}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {touched.name && errors.name && (
            <div className={style.error}>{errors.name}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <textarea
            className="form-control"
            id="description"
            placeholder="Enter product description"
            name="description"
            value={values.description}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {touched.description && errors.description && (
            <div className={style.error}>{errors.description}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="price" className="form-label">
            Price
          </label>
          <input
            type="number"
            className="form-control"
            id="price"
            placeholder="Enter product price"
            name="price"
            value={values.price}
            onBlur={handleBlur}
            onChange={handleChange}
            min="0"
          />
          {touched.price && errors.price && (
            <div className={style.error}>{errors.price}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="catId" className="form-label">
            Category Id
          </label>
          <input
            type="number"
            className="form-control"
            id="catId"
            placeholder="Enter Category Id"
            name="categoryId"
            value={values.categoryId}
            onBlur={handleBlur}
            onChange={handleChange}
            min="1"
            readOnly={isEdit}
          />

          {touched.categoryId && errors.categoryId && (
            <div className={style.error}>{errors.categoryId}</div>
          )}
        </div>

        <button
          type="submit"
          className={`btn btn-primary ${style.create}`}
          disabled={isSubmitting}
        >
          {isEdit
            ? isSubmitting
              ? "Updating..."
              : "Update Product"
            : isSubmitting
            ? "Creating..."
            : "Create Product"}
        </button>
      </form>
    </div>
  );
}
