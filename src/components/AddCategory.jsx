import { Formik } from "formik";
import * as Yup from "yup";
import axios from "axios";

const CATEGORY_API_URL =
    "https://69565820b9b81bad7af2c2a5.mockapi.io/category";

const pageStyle = "p-6 bg-rose-50 min-h-full border-2 border-rose-300 rounded-lg";
const inputStyle =
    "w-full px-4 py-2 rounded-md bg-white border-2 border-rose-300 text-gray-700 " +
    "focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition";
const fieldsetStyle = "border-2 border-rose-300 rounded-lg p-5 bg-rose-50/60";
const legendStyle = "px-2 text-rose-700 font-semibold";
const labelStyle = "text-sm text-gray-600 mb-1";
const errorStyle = "text-sm text-red-500 mt-1";
const submitBtnStyle =
    "px-6 py-2 bg-rose-600 text-white rounded hover:bg-rose-700 transition";

const validationSchema = Yup.object({
    name: Yup.string()
        .min(3, "Category name must be at least 3 characters")
        .required("Category name is required"),
    image: Yup.string()
        .url("Enter a valid image URL")
        .required("Category image is required"),
    description: Yup.string()
        .min(10, "Description must be at least 10 characters")
        .required("Description is required"),
});

export default function AddCategory() {
    return (
        <div className={pageStyle}>
            <h1 className="text-2xl font-bold text-rose-900 mb-1">
                Add Category
            </h1>
            <p className="text-sm text-rose-600 mb-6">
                Create or add category here
            </p>

            <Formik
                initialValues={{
                    name: "",
                    image: "",
                    description: "",
                }}
                validationSchema={validationSchema}
                onSubmit={async (values, { resetForm }) => {
                    try {
                        await axios.post(CATEGORY_API_URL, values);
                        alert("Category added successfully ✅");
                        resetForm();
                    } catch {
                        alert("Failed to add category ❌");
                    }
                }}
            >
                {({
                    values,
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    handleSubmit,
                }) => (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Category Information */}
                        <fieldset className={fieldsetStyle}>
                            <legend className={legendStyle}>
                                Category Information
                            </legend>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <p className={labelStyle}>Category Name</p>
                                    <input
                                        id="name"
                                        name="name"
                                        value={values.name}
                                        className={inputStyle}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                    />
                                    {errors.name && touched.name && (
                                        <p className={errorStyle}>
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <p className={labelStyle}>Category Image</p>
                                    <input
                                        id="image"
                                        name="image"
                                        value={values.image}
                                        className={inputStyle}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                    />
                                    {errors.image && touched.image && (
                                        <p className={errorStyle}>
                                            {errors.image}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="mt-4">
                                <p className={labelStyle}>
                                    Category Description
                                </p>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={values.description}
                                    className={`${inputStyle} h-28 resize-none`}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                />
                                {errors.description &&
                                    touched.description && (
                                        <p className={errorStyle}>
                                            {errors.description}
                                        </p>
                                    )}
                            </div>
                        </fieldset>

                        <button type="submit" className={submitBtnStyle}>
                            SUBMIT
                        </button>
                    </form>
                )}
            </Formik>
        </div>
    );
}
