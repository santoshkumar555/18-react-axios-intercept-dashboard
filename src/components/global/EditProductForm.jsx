import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import newAxios from "../../utils/axiosInstance";

const ProductSchema = Yup.object({
    name: Yup.string().required("Product name is required"),
    image: Yup.string().url("Invalid URL").required("Image URL required"),
    description: Yup.string().required("Description is required"),
    material: Yup.string().required("Material required"),

    price: Yup.number()
        .typeError("Price must be a number")
        .positive()
        .required("Price required"),

    quantity: Yup.number().min(0).required("Quantity required"),

    category: Yup.string().required("Category required"),

    discount: Yup.number().min(0).max(100).required("Discount required"),

    totalRevenue: Yup.number().min(0).required("Total revenue required"),

    tags: Yup.string().nullable(),

    rating: Yup.number()
        .min(0)
        .max(100) // ✅ API ke according
        .nullable(),
});

/* ---- REUSABLE UI COMPONENTS ---- */
const Section = ({ title, children }) => (
    <div className="border border-rose-300 rounded-md p-4 space-y-4">
        <h3 className="font-semibold text-blue-600">{title}</h3>
        {children}
    </div>
);

const TwoCol = ({ children }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
);

const ThreeCol = ({ children }) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{children}</div>
);

const Input = ({ name, label }) => (
    <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <Field
            name={name}
            className="w-full rounded-md border border-gray-300 px-3 py-2
                    focus:outline-none focus:ring-2 focus:ring-rose-400"
        />
        <ErrorMessage
            name={name}
            component="p"
            className="text-xs text-red-500"
        />
    </div>
);

const Textarea = ({ name, label }) => (
    <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <Field
            as="textarea"
            rows={4}
            name={name}
            className="w-full rounded-md border border-gray-300 px-3 py-2
                    focus:outline-none focus:ring-2 focus:ring-rose-400"
        />
        <ErrorMessage
            name={name}
            component="p"
            className="text-xs text-red-500"
        />
    </div>
);

const Select = ({ name, label, children }) => (
    <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <Field
            as="select"
            name={name}
            className="w-full rounded-md border border-gray-300 px-3 py-2 bg-white
                    focus:outline-none focus:ring-2 focus:ring-rose-400"
        >
            {children}
        </Field>
        <ErrorMessage
            name={name}
            component="p"
            className="text-xs text-red-500"
        />
    </div>
);

/* ---- MAIN COMPONENT ---- */
export default function EditProductForm({
    initialValues,
    id,
    setUpdate,
    onClose,
}) {
    /* ---- Submit Handler ---- */
    const handleSubmit = async (values, { setSubmitting }) => {
        try {
            await newAxios.put(`/product/${id}`, values);

            toast.success("Product updated successfully 🎉");

            setUpdate((prev) => prev + 1); // refresh list
            onClose(); // close modal
        } catch (error) {
            console.error(error);
            toast.error(error.message || "Update failed");
        } finally {
            setSubmitting(false);
        }
    };

    /* ---- JSX ---- */
    return (
        <Formik
            initialValues={initialValues}
            validationSchema={ProductSchema}
            onSubmit={handleSubmit}
            enableReinitialize
        >
            {() => (
                <Form className="space-y-6">
                    {/* PRODUCT INFO */}
                    <Section title="Product Information">
                        <TwoCol>
                            <Input name="name" label="Product Name" />
                            <Input name="image" label="Image URL" />
                        </TwoCol>

                        <Textarea name="description" label="Description" />

                        <ThreeCol>
                            <Input name="material" label="Material" />
                            <Input name="price" label="Price (₹)" />
                            <Input name="quantity" label="Stock" />
                        </ThreeCol>
                    </Section>

                    {/* CATEGORY + SALES */}
                    <TwoCol>
                        <Section title="Product Category">
                            <Select name="category" label="Category">
                                <option value="">Select category</option>
                                <option value="Phone">Phone</option>
                                <option value="Clothes">Clothes</option>
                                <option value="Electronics">Electronics</option>
                            </Select>
                        </Section>

                        <Section title="Sales Information">
                            <TwoCol>
                                <Input name="sold" label="Sold" />
                                <Input name="discount" label="Discount (%)" />
                            </TwoCol>
                        </Section>
                    </TwoCol>

                    {/* EXTRA INFO */}
                    <Section title="Additional Information">
                        <TwoCol>
                            <Input name="tags" label="Tags" />
                            <Input name="rating" label="Rating (0–5)" />
                        </TwoCol>
                    </Section>

                    {/* SUBMIT */}
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white
                       font-semibold px-6 py-2 rounded-md
                       disabled:opacity-60"
                    >
                        Update Product
                    </button>
                </Form>
            )}
        </Formik>
    );
}
