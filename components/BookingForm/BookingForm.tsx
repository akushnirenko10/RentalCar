"use client";

import { bookCar } from "@/lib/api/clientsApi";
import { BookCarBody } from "@/types/booking";
import axios from "axios";
import { ErrorMessage, Field, Form, Formik, FormikHelpers } from "formik";
import toast, { Toaster } from "react-hot-toast";
import { MdOutlineErrorOutline } from "react-icons/md";
import * as Yup from "yup";
import css from "./BookingForm.module.css";

const initialValues: BookCarBody = {
  name: "",
  email: "",
  comment: "",
};

const Schema = Yup.object().shape({
  name: Yup.string().min(2, "Too short").required("Name is required"),
  email: Yup.string()
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Invalid email")
    .required("Email is required"),
  comment: Yup.string().required("Comment is required"),
});

interface BookingFormProps {
  carId: string;
}

export default function BookingForm({ carId }: BookingFormProps) {
  const handleSubmit = async (
    values: BookCarBody,
    actions: FormikHelpers<BookCarBody>,
  ) => {
    try {
      const res = await bookCar(carId, values);
      toast.success(res.message);
      actions.resetForm();
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? (error.response?.data?.error ?? error.message)
        : "Something went wrong";

      toast.error(message);
    }
  };
  return (
    <div className={css.wrapper}>
      <div>
        <Toaster position="top-right" />
      </div>
      <h2 className={css.title}>Book your car now</h2>
      <p className={css.subtitle}>
        Stay connected! We are always ready to help you.
      </p>
      <Formik
        onSubmit={handleSubmit}
        initialValues={initialValues}
        validationSchema={Schema}
      >
        <Form className={css.form}>
          <label className={css.field}>
            <Field name="name" placeholder="Name*" className={css.input} />
            <span className={css.label}>Name*</span>
            <MdOutlineErrorOutline className={css.errorIcon} />
            <ErrorMessage name="name" component="span" className={css.error} />
          </label>

          <label className={css.field}>
            <Field
              name="email"
              type="email"
              placeholder="Email*"
              className={css.input}
            />
            <span className={css.label}>Email*</span>
            <MdOutlineErrorOutline className={css.errorIcon} />
            <ErrorMessage name="email" component="span" className={css.error} />
          </label>

          <label className={css.field}>
            <Field
              as="textarea"
              name="comment"
              placeholder="Comment"
              className={`${css.input} ${css.textarea}`}
            />
            <span className={css.label}>Comment*</span>
            <MdOutlineErrorOutline className={css.errorIcon} />
            <ErrorMessage
              name="comment"
              component="span"
              className={css.error}
            />
          </label>
          <button type="submit" className={css.send}>
            Send
          </button>
        </Form>
      </Formik>
    </div>
  );
}
