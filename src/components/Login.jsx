import { Formik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";
import { FaGoogle, FaGithub, FaTwitter, FaFacebookF } from "react-icons/fa";

const pageStyle =
    "min-h-screen flex items-center justify-center bg-rose-50 p-6";

const cardStyle =
    "w-full max-w-md bg-white border-2 border-rose-300 rounded-2xl p-8";

const inputStyle =
    "w-full px-4 py-2 rounded-md bg-white border-2 border-rose-300 text-gray-700 " +
    "focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition";

const labelStyle = "text-sm text-gray-600 mb-1";
const errorStyle = "text-sm text-red-500 mt-1";

export default function Login() {
    const [formError, setFormError] = useState("");
    const navigate = useNavigate();

    const validationSchema = Yup.object({
        username: Yup.string()
            .trim()
            .min(3, "Username must be at least 3 characters")
            .max(15, "Username must not exceed 15 characters")
            .required("Username is required"),

        password: Yup.string()
            .trim()
            .min(6, "Password must be at least 6 characters")
            .max(16, "Password must not exceed 16 characters")
            .required("Password is required"),
    });

    return (
        <div className={pageStyle}>
            <Formik
                initialValues={{ username: "", password: "" }}
                validationSchema={validationSchema}
                onSubmit={(values, { setSubmitting, resetForm }) => {
                    setFormError("");
                    axios
                        .post("https://dummyjson.com/user/login", values)
                        .then((res) => {
                            sessionStorage.setItem(
                                "token",
                                res.data.accessToken
                            );
                            toast.success("Login Success 👍");
                            resetForm();
                            navigate("/dashboard");
                        })
                        .catch((err) => {
                            setFormError(
                                err?.response?.data?.message || "Login failed"
                            );
                            toast.error("Wrong Credentials. Login Failed");
                        })
                        .finally(() => {
                            setSubmitting(false);
                        });
                }}
            >
                {({
                    values,
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    isSubmitting,
                }) => (
                    <form onSubmit={handleSubmit} className={cardStyle}>
                        {/* Header */}
                        <div className="mb-6 text-center">
                            <h2 className="text-2xl font-bold text-rose-900">
                                Login Form
                            </h2>
                            <p className="text-sm text-rose-600 mt-1">
                                Welcome back! Please login to your account
                            </p>
                        </div>

                        {/* Username */}
                        <div className="mb-4">
                            <p className={labelStyle}>Username</p>
                            <input
                                type="text"
                                name="username"
                                value={values.username}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="emilys"
                                className={inputStyle}
                            />
                            {errors.username && touched.username && (
                                <p className={errorStyle}>{errors.username}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="mb-4">
                            <p className={labelStyle}>Password</p>
                            <input
                                type="password"
                                name="password"
                                value={values.password}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="••••••••"
                                className={inputStyle}
                            />
                            {errors.password && touched.password && (
                                <p className={errorStyle}>{errors.password}</p>
                            )}
                        </div>

                        {/* Remember + Forgot (UI only) */}
                        <div className="flex items-center justify-between text-sm mb-5">
                            <label className="flex items-center gap-2 text-gray-600">
                                <input
                                    type="checkbox"
                                    className="accent-rose-600"
                                />
                                Remember me
                            </label>

                            <span className="text-rose-600 cursor-pointer hover:underline">
                                Forgot password?
                            </span>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full px-6 py-2 bg-rose-600 text-white rounded hover:bg-rose-700 transition disabled:opacity-50"
                        >
                            Login
                        </button>

                        {formError && (
                            <p className="text-sm text-red-500 text-center mt-3">
                                {formError}
                            </p>
                        )}

                        {/* Divider */}
                        {/* <div className="flex items-center gap-3 my-6">
                            <div className="h-px flex-1 bg-rose-200" />
                            <span className="text-xs text-gray-500">
                                or sign in with
                            </span>
                            <div className="h-px flex-1 bg-rose-200" />
                        </div> */}

                        {/* Social Icons (UI ONLY) */}
                        {/* <div className="flex justify-center gap-4 text-rose-600">
                            <div className="p-2 border-2 border-rose-300 rounded-md cursor-pointer hover:bg-rose-50">
                                <FaGoogle />
                            </div>
                            <div className="p-2 border-2 border-rose-300 rounded-md cursor-pointer hover:bg-rose-50">
                                <FaGithub />
                            </div>
                            <div className="p-2 border-2 border-rose-300 rounded-md cursor-pointer hover:bg-rose-50">
                                <FaTwitter />
                            </div>
                            <div className="p-2 border-2 border-rose-300 rounded-md cursor-pointer hover:bg-rose-50">
                                <FaFacebookF />
                            </div>
                        </div> */}

                        {/* Footer */}
                        <p className="text-sm text-gray-600 text-center mt-6">
                            Don’t have an account?{" "}
                            <span className="text-rose-600 font-medium cursor-pointer hover:underline">
                                Sign up
                            </span>
                        </p>
                    </form>
                )}
            </Formik>
        </div>
    );
}
