import React, { useEffect, useState } from "react";
import style from "./Create.module.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../../components/loading/Loader";

export default function CreateCategory() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(isEdit);
  const [serverErr, setServerErr] = useState("");

  const validationSchema = Yup.object({
    name: Yup.string().min(3, "min 3 chars").required("name is required"),
  });

  const initialValues = {
    name: "",
  };

  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (vals, { setSubmitting, resetForm }) => {
      try {
        // payload (أرسليه دائمًا، بدون شرط إضافي)
        const payload = {
          name: vals.name ?? null,
        };

        if (isEdit) {
          await axios.patch(
            `${import.meta.env.VITE_API_URL}/categories/${id}`,
            payload
          );
          toast.success("Product updated!");
        } else {
          await axios.post(
            `${import.meta.env.VITE_API_URL}/categories`,
            payload
          );
          toast.success("category created!");
          resetForm();
        }

        navigate("/categories");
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
          `${import.meta.env.VITE_API_URL}/categories/${id}`
        );
        formik.setValues({
          name: data?.name ?? "",
        });
      } catch (e) {
        console.error(e);
        setServerErr("Failed to load category.");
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
      <h2 className="mb-3">
        {isEdit ? "Edit category" : "Create New category"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <input
            type="text"
            className="form-control"
            id="title"
            placeholder="Enter category title"
            name="name"
            value={values.name}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {touched.name && errors.name && (
            <div className={style.error}>{errors.name}</div>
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
              : "Update Category"
            : isSubmitting
            ? "Creating..."
            : "Create Category"}
        </button>
      </form>
    </div>
  );
}
