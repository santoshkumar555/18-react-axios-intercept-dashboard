import { Formik } from "formik";
import * as Yup from "yup";
import newAxios from "../utils/axiosInstance"

const pageStyle = "p-6 bg-rose-50 min-h-screen border-2 border-rose-300 rounded-lg";
const inputStyle =
    "w-full px-4 py-2 rounded-md bg-white border-2 border-rose-300 text-gray-700 " +
    "focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition";
const fieldsetStyle = "border-2 border-rose-300 rounded-lg p-5 bg-rose-50/60";
const legendStyle = "px-2 text-rose-700 font-semibold";
const labelStyle = "text-sm text-gray-600 mb-1";
const helperTextStyle = "text-xs text-gray-500 mt-2";
const errorStyle = "text-sm text-red-500 mt-1";
const submitBtnStyle =
    "px-6 py-2 bg-rose-600 text-white rounded hover:bg-rose-700 transition";

const validationSchema = Yup.object({
    name: Yup.string().required("Product name is required"),
    description: Yup.string().required("Description is required"),
    price: Yup.number().required("Price is required"),
    category: Yup.string().required("Category is required"),
});

export default function AddProduct() {
    return (
        <div className={pageStyle}>
            <h1 className="text-2xl font-bold text-rose-900 mb-1">
                Add Product
            </h1>
            <p className="text-sm text-rose-600 mb-6">
                Create or add product here
            </p>

            <Formik
                initialValues={{
                    name: "",
                    image: "",
                    description: "",
                    material: "",
                    price: "",
                    discount: "",
                    category: "",
                    quantity: "",
                    totalRevenue: "",
                    tags: "",
                    rating: "",
                }}
                validationSchema={validationSchema}
                onSubmit={async (values, { resetForm }) => {
                    try {
                        await newAxios.post("/product", values);
                        alert("Product added successfully ✅");
                        resetForm();
                    } catch {
                        alert("Failed to add product ❌");
                    }
                }}
            >
                {({ errors, touched, handleChange, handleSubmit }) => (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Product Information */}
                        <fieldset className={fieldsetStyle}>
                            <legend className={legendStyle}>
                                Product Information
                            </legend>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <p className={labelStyle}>Product Name</p>
                                    <input
                                        id="name"
                                        name="name"
                                        className={inputStyle}
                                        onChange={handleChange}
                                    />
                                    {errors.name && touched.name && (
                                        <p className={errorStyle}>{errors.name}</p>
                                    )}
                                </div>

                                <div>
                                    <p className={labelStyle}>Product Image</p>
                                    <input
                                        id="image"
                                        name="image"
                                        className={inputStyle}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="mt-4">
                                <p className={labelStyle}>Product Description</p>
                                <textarea
                                    id="description"
                                    name="description"
                                    className={`${inputStyle} h-28 resize-none`}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="grid md:grid-cols-3 gap-4 mt-4">
                                <div>
                                    <p className={labelStyle}>Material</p>
                                    <input
                                        id="material"
                                        name="material"
                                        className={inputStyle}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div>
                                    <p className={labelStyle}>Price</p>
                                    <input
                                        id="price"
                                        name="price"
                                        className={inputStyle}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div>
                                    <p className={labelStyle}>Discount (%)</p>
                                    <input
                                        id="discount"
                                        name="discount"
                                        className={inputStyle}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </fieldset>

                        {/* Category & Sales */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <fieldset className={fieldsetStyle}>
                                <legend className={legendStyle}>
                                    Product Category
                                </legend>

                                <p className={labelStyle}>Category</p>
                                <select
                                    name="category"
                                    className={inputStyle}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Category</option>
                                    <option>Clothing</option>
                                    <option>Electronics</option>
                                    <option>Furniture</option>
                                </select>

                                {errors.category && touched.category && (
                                    <p className={errorStyle}>{errors.category}</p>
                                )}
                            </fieldset>

                            <fieldset className={fieldsetStyle}>
                                <legend className={legendStyle}>
                                    Sales Information
                                </legend>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className={labelStyle}>Quantity Sold</p>
                                        <input
                                            id="quantity"
                                            name="quantity"
                                            className={inputStyle}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div>
                                        <p className={labelStyle}>Total Revenue</p>
                                        <input
                                            id="totalRevenue"
                                            name="totalRevenue"
                                            className={inputStyle}
                                        />
                                    </div>
                                </div>
                            </fieldset>
                        </div>

                        {/* Additional Information */}
                        <fieldset className={fieldsetStyle}>
                            <legend className={legendStyle}>
                                Additional Information
                            </legend>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <p className={labelStyle}>Tags</p>
                                    <input
                                        id="tags"
                                        name="tags"
                                        className={inputStyle}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div>
                                    <p className={labelStyle}>Avg Rating</p>
                                    <input
                                        id="rating"
                                        name="rating"
                                        className={inputStyle}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <p className={helperTextStyle}>
                                Separate each tag with a comma (e.g. cotton,
                                casual, oversized)
                            </p>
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
